import os

import requests

response = requests.get(
    os.environ["FUNCTION_URL"],
    headers={"apikey": os.environ["SUPABASE_PUBLISHABLE_KEY"]},
    timeout=30,
)
response.raise_for_status()
print(response.json())
