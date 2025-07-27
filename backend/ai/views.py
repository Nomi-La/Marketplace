import base64
import json
import re
from datetime import date

from django.conf import settings
from drf_yasg.utils import swagger_auto_schema
from openai import OpenAI
from rest_framework.decorators import api_view, permission_classes, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser
# from rest_framework.permissions import IsAuthenticated
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from supermarket.models import RetailChain
from .serializers import ReceiptRequestSerializer, ReceiptResponseSerializer

client = OpenAI(api_key=settings.OPENAI_API_KEY)

# Allowed product categories
ALLOWED_CATEGORIES = [
    "Fruits & vegetables",
    "Meat & fish",
    "Dairy, eggs & fresh convenience food",
    "Bread, pastries & breakfast",
    "Pasta, condiments & canned food",
    "Snacks & sweets",
    "Frozen food",
    "Drinks, coffee & tea",
    "Wine, beer & spirits",
    "Drugstore & cosmetics",
    "Laundry & cleaning",
    "Baby & kids",
    "Pets",
    "Household & living",
    "Clothing & accessories"
]

# Retail chains from the database
# Philippe: this code had to change in order to make first migrations for supermarket after reset the data base. Nomi.
try:
    retail_chains = list(RetailChain.objects.all().values("id", "name"))
    retail_chain_map = "\n".join([f"- {r['name']} (ID: {r['id']})" for r in retail_chains])
except Exception:
    retail_chains = []
    retail_chain_map = ""

# Category list formatted for prompt
category_list_text = "\n".join(ALLOWED_CATEGORIES)

prompt = f"""
You are a receipt parser. Analyze the receipt image and extract structured data. Return valid JSON only.

IMPORTANT: Only support the following retail chains. Do not accept or guess other names.

Supported Retail Chains:
{retail_chain_map}

If the receipt comes from a chain that is not in this list, return:
{{ "error": "Unsupported retail chain. Only the provided retail chains are supported." }}

Expected JSON format:
{{
  "receipt_date": "YYYY-MM-DD",
  "upload_date": "YYYY-MM-DD",
  "total": float,
  "products": [
    {{
      "name": string or null,
      "category": string or null,
      "amount": int or null,
      "price": float or null,
      "discount": float (default is 0 if not shown),
      "total_price": float or null,
      "date": same as receipt_date,
      "confidence_score": float between 0 and 1,
      "remark": string or null
    }}
  ],
  "supermarket": {{
    "name": string (e.g. 'Zürich Hauptbahnhof'),
    "retail_chain": {{
      "name": must match one of the supported names exactly (case-insensitive),
      "id": must match the correct ID from the list
    }}
  }},
  "remark": string or null
}}

Product Category Rules:
- Each product must be assigned one of the following categories (choose the best match):

{category_list_text}

- Do not invent or guess new categories.
- If unsure, use: "category": null

Confidence & Remark Rules:
- Each product must include a "confidence_score" between 0 and 1:
  - 1.0 = fully confident (clear text)
  - Below 0.7 = uncertain (e.g., blurry or partial)
  - Below 0.4 = very uncertain or likely incorrect

- Each product must also include a "remark" field:
  - Use "abbreviation detected" if the product name appears truncated or partial
  - Use "low confidence" if any value is blurry, uncertain, or likely inferred
  - Use "unreadable product name" if the product name is missing or illegible
  - Otherwise, use null

Other Rules:
- If a field cannot be read from the receipt, use null.
- 'discount' should default to 0 if not shown.
- 'upload_date' is today's date.
- Use the top-level 'remark' only for general receipt issues (e.g. blurry or incomplete).
- If the receipt is unreadable or too incomplete, return:
  {{ "error": "Unable to read the receipt." }}

Only return clean, valid JSON — no markdown or extra text.
"""


def clean_openai_json(text):
    """Strips markdown-style code blocks and parses JSON safely."""
    text = text.strip()
    if text.startswith("```"):
        text = re.sub(r"^```(?:json)?\n?", "", text)
        text = re.sub(r"\n?```$", "", text)
    return json.loads(text)


@swagger_auto_schema(
    method='post',
    request_body=ReceiptRequestSerializer,
    responses={200: ReceiptResponseSerializer},
    consumes=["multipart/form-data"]
)
@api_view(['POST'])
@permission_classes([AllowAny])
# @permission_classes([IsAuthenticated])
@parser_classes([MultiPartParser, FormParser])
def analyze_receipt(request):
    serializer = ReceiptRequestSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=400)

    image = serializer.validated_data["image"]
    try:
        image_bytes = image.read()
        base64_image = base64.b64encode(image_bytes).decode("utf-8")

        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are a helpful and accurate receipt analysis assistant."},
                {
                    "role": "user",
                    "content": [
                        {"type": "text", "text": prompt},
                        {"type": "image_url", "image_url": {"url": f"data:image/jpeg;base64,{base64_image}"}}
                    ]
                }
            ]
        )

        content = response.choices[0].message.content
        data = clean_openai_json(content)

        if "error" in data:
            return Response(data, status=400)

        data["upload_date"] = str(date.today())
        return Response(data)

    except Exception as e:
        return Response({"error": str(e)}, status=500)
