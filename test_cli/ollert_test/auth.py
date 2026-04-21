from ollert_test import config, make_request

def update_tokens(response):
  if not response: return

  data = response.json()
  config.REFRESH_TOKEN = data.get("refresh_token")
  config.ACCESS_TOKEN  = data.get("access_token")
  config.EXPIRES_AT    = data.get("expires_at")

def login(email : str, password : str):
  response = make_request(
    "POST",
    "auth/login", {
      "json": {
        "email": email,
        "password": password
      }
    }
  )
  update_tokens(response)

def logout():
  if not config.ACCESS_TOKEN:
    print("No valid access token stored. Try logging in or registering first.")
    return

  response = make_request(
    "POST",
    "auth/logout", {
      "headers": {
        "Authorization": f"Bearer {config.ACCESS_TOKEN}"
      }
    }
  )
  # resets tokens
  config.REFRESH_TOKEN = None
  config.ACCESS_TOKEN  = None
  config.EXPIRES_AT    = None

def register(email : str, password : str, full_name : str):
  response = make_request(
    "POST",
    "auth/register", {
      "json": {
        "email": email,
        "password": password,
        "full_name": full_name
      }
    }
  )
  update_tokens(response)

def refresh():
  if not config.REFRESH_TOKEN:
    print("No valid refresh token stored. Try logging in or registering first.")
    return

  response = make_request(
    "POST",
    "auth/refresh", {
      "json": {
        "refresh_token": config.REFRESH_TOKEN
      }
    }
  )
  update_tokens(response)

