"""
Route.Request module is in charge of parsing and handling incoming JSON requests.
"""

from flask import request

from ollert.data.error import AuthHeadErr, MissFieldErr

def parse_request(*fields : str) -> tuple[str, ...]:
  parsed = []

  # reads auth header
  acc_token = ""
  auth_header = request.headers.get("Authorization")
  if auth_header:
    if auth_header.startswith("Bearer "):
      acc_token = auth_header.replace("Bearer ", "")
    else:
      raise AuthHeadErr()
  parsed.append(acc_token)

  # reads potential fields with json data
  if fields:
    data = request.json
    for f in fields:
      value = data.get(f)
      if not value:
        raise MissFieldErr(f)
      parsed.append(value)

  return tuple(parsed)

def parse_queries(*query_params : str):
  parsed = []

  data = request.args
  for q in query_params:
    value = data.get(q)
    parsed.append(value)

  return tuple(parsed)

def is_query_true(query : str) -> bool:
  is_query = query.lower() == "true"
  return is_query

