from ollert_test import config, make_request

def fetch(suburl : str, details : str, filters : list[tuple[str, str]] = []):
  if not config.ACCESS_TOKEN:
    print("No valid access token stored. Try logging in or registering first.")
    return

  # applies filters
  for i, (key, value) in enumerate(f for f in filters if f[1]):
    separator = "?" if i == 0 else "&"
    suburl += f"{separator}{key}={value}"

  response = make_request(
    "GET",
    suburl, {
      "headers": {
        "Authorization": f"Bearer {config.ACCESS_TOKEN}"
      }
    }
  )
  if not response: return
  table = response.json()

  # leaves gap between input and returned content
  print()
  for row in table:
    for d in details:
      print(f"{d}: {row.get(d)}")

