from importlib.metadata import version
import sys
import requests
from requests.exceptions import ConnectionError
# ollert_test
from ollert_test import config

__project_name__ = "ollert_test"
__version__ = version(__project_name__)

def make_request(method : str, suburl : str, kwargs={}):
  try:
    response = requests.request(
      method,
      f"{config.URL}/{suburl}",
      **kwargs
    )
  except ConnectionError as e:
    print("Failed to connect. Make sure that the Ollert Flask app is running.")
    sys.exit(1)

  if response.status_code != 200:
    print(f"[{response.status_code}] {response.text}")
    return None

  return response

