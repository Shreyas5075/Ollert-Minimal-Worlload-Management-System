"""
Route.Auth module is in charge of routing user authentication processes.
"""

from flask import Blueprint

from ollert.data.auth import sb_login, sb_logout, sb_register, sb_refresh
from ollert.data.table import Token
from ollert.route.request import parse_request

bp_auth = Blueprint("authentication", __name__)

@bp_auth.route("/login", methods=["POST"])
def login() -> Token:
  """
  Reads \"email\" and \"password\" from JSON request and attempts to login to Supabase with these credentials using :meth:`data.auth.sb_login`. Called when accessing \"/auth/login\".
  
  :returns:
    - Success: Access and refresh tokens that the user can store.
    - Failure: :ref:`stat-bad-auth` error code.
  """
  _, email, password = parse_request("email", "password")
  tokens = sb_login(email, password)
  return tokens

@bp_auth.route("/logout", methods=["POST"])
def logout() -> str:
  """
  Reads access token from JSON request header and attempts to logout the associated user using :meth:`data.auth.sb_logout`. Called when accessing \"/auth/logout\".
  
  :returns:
    - Success: :ref:`stat-success` code.
    - Failure: :ref:`stat-bad-auth` error code.
  """
  acc_token, = parse_request()
  sb_logout(acc_token)
  return "Logged out successfully."

@bp_auth.route("/register", methods=["POST"])
def register() -> Token:
  """
  Reads \"email\", \"password\", and \"full_name\" from JSON request and attempts to register to Supabase with these credentials using :meth:`data.auth.sb_register`. Called when accessing \"/auth/register\".
  
  :returns:
    - Success: Access and refresh tokens that the user can store.
    - Failure: :ref:`stat-bad-auth` error code.
  """
  _, email, password, full_name = parse_request("email", "password", "full_name")
  tokens = sb_register(email, password, full_name)
  return tokens

@bp_auth.route("/refresh", methods=["POST"])
def refresh() -> Token:
  _, ref_token = parse_request("refresh_token")
  tokens = sb_refresh(ref_token)
  return tokens

