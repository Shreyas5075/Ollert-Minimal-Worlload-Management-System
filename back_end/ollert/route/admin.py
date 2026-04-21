from functools import wraps

from ollert.data.admin import sb_me_is_admin
from ollert.data.error import MissPermsErr
from ollert.route.request import parse_request

def require_admin(func):
  @wraps(func)
  def wrapper(*args, **kwargs):
    acc_token, = parse_request()
    if not sb_me_is_admin(acc_token):
      raise MissPermsErr()
    return func(*args, **kwargs)
  return wrapper

