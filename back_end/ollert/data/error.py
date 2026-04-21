# error codes
EC_FORMT = 400
EC_AUTH  = 401
EC_PERMS = 403
EC_GENRC = 500

class AppErr(Exception):
  def __init__(self, msg : str, code : int):
    self.msg = msg
    self.code = code  

class AuthHeadErr(AppErr):
  def __init__(self):
    self.msg = "Bad authorisation header (unauthorised)."
    self.code = EC_AUTH

class MissFieldErr(AppErr):
  def __init__(self, field : str):
    self.msg = f"Missing field ({field}.)"
    self.code = EC_FORMT

class MissPermsErr(AppErr):
  def __init__(self):
    self.msg = "Missing permissions for action (not admin)."
    self.code = EC_PERMS

