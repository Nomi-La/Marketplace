import base64
import json
import re
from datetime import date

from django.conf import settings
from drf_yasg.utils import swagger_auto_schema
from openai import OpenAI
from rest_framework.decorators import api_view, permission_classes, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.permissions import IsAuthenticated
# from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .serializers import ReceiptRequestSerializer, ReceiptResponseSerializer
from supermarket.models import RetailChain

client = OpenAI(api_key=settings.OPENAI_API_KEY)

retail_chains = list(RetailChain.objects.all().values("id", "name"))
retail_chain_map = "\n".join([f"- {r['name']} (ID: {r['id']})" for r in retail_chains])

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
      "name": "string",
      "category": "string (e.g. 'Dairy')",
      "amount": int,
      "price": float,
      "discount": float,
      "total_price": float,
      "date": "same as receipt_date",
      "remark": string or null
    }}
  ],
  "supermarket": {{
    "name": "string (e.g. 'Zürich Hauptbahnhof')",
    "retail_chain": {{
      "name": "must match one of the supported names exactly (case-insensitive)",
      "id": "must match the correct ID from the list"
    }}
  }},
  "remark": string or null
}}

Strict Rules:
- If the receipt shows an unlisted chain (e.g. 'Denner'), return the error JSON.
- Do not invent or assume names that are not listed.
- Match based on logos or text on the receipt only if they clearly correspond to a supported chain.
- Always return only valid JSON — no markdown or extra text.

If the receipt is unreadable or too blurry to extract basic data, return:
{{ "error": "Unable to read the receipt." }}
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
# @permission_classes([AllowAny])
@permission_classes([IsAuthenticated])
@parser_classes([MultiPartParser, FormParser])
def analyze_receipt(request):
    # return Response(retail_chains_json)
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
