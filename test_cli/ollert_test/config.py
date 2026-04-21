URL = "http://127.0.0.1:5000"
REFRESH_TOKEN = None
ACCESS_TOKEN = None
EXPIRES_AT = None

def print_tokens():
  if not REFRESH_TOKEN or not ACCESS_TOKEN or not EXPIRES_AT:
    print("No valid tokens stored. Try logging in or registering first.")
    return

  title = {
    "Refresh Token": REFRESH_TOKEN,
    "Access Token": ACCESS_TOKEN,
    "Expires At": EXPIRES_AT
  }

  for t in title:
    print("=" * len(t))
    print(t)
    print("=" * len(t))
    print(title[t])

