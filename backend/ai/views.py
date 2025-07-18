from rest_framework.decorators import api_view, permission_classes, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from drf_yasg.utils import swagger_auto_schema
from django.conf import settings
from openai import OpenAI
from datetime import date
import base64
import json
import re

from .serializers import ReceiptRequestSerializer, ReceiptResponseSerializer

client = OpenAI(api_key=settings.OPENAI_API_KEY)

prompt = f"""
You are a receipt parser. Analyze the receipt image and extract structured data in the following format. Return valid JSON.

Always return valid JSON in this format:
{{
  "receipt_date": "YYYY-MM-DD",
  "upload_date": "YYYY-MM-DD",
  "total": float,
  "products": [
    {{
      "name": "string",
      "category": "string (assign a reasonable category, e.g. 'Dairy', 'Bakery', 'Drinks', 'Household')",
      "amount": int,
      "price": float,
      "discount": float (default is 0 if not shown),
      "total_price": float,
      "date": "same as receipt_date",
      "remark": string or null  // e.g. "abbreviation detected", or null if no remark
    }}
  ],
  "supermarket": {{
    "name": "string (e.g. 'Solothurn Rosengarten')",
    "retail_chain": {{
      "name": "string (e.g. 'Coop', 'Migros')"
    }}
  }},
  "remark": string or null  // optional top-level remark, e.g. "some fields could not be extracted", or null if all looks good
}}

Rules:
- If a field cannot be read from the receipt, use null.
- 'discount' should default to 0 if no discount is visible.
- 'upload_date' is today’s date.
- 'category' is not on the receipt; you must infer it from the product name.
- Use the 'remark' field (at product level) to capture uncertainty about individual entries:
  - If the product name includes abbreviations or partial text → "abbreviation detected"
  - If a value (like price or amount) is inferred with low confidence → e.g. "low confidence"
  - Otherwise, set 'remark' to null.

- Use the top-level 'remark' to capture any general uncertainty:
  - For example, if the supermarket name is missing, date unreadable, or receipt is blurry in places → "receipt partially unreadable", etc.
  - If everything was parsed confidently, set it to null.

- If the receipt is too blurry or incomplete to extract basic data (like date, total, and at least one product), return:
  {{ "error": "Unable to read the receipt." }}
- Return only valid JSON, with no explanation or text outside it.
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
