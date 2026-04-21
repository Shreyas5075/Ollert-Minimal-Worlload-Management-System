from flask import Blueprint
from supabase import AuthApiError

from ollert.data.error import (
  AppErr,
  EC_AUTH,
  EC_GENRC
)

bp_err = Blueprint("error", __name__)

@bp_err.app_errorhandler(AppErr)
def on_app_err(e : AppErr):
  return {"error": e.msg}, e.code

@bp_err.app_errorhandler(AuthApiError)
def on_auth_err(e : AuthApiError):
  return {"error": str(e)}, EC_AUTH

@bp_err.app_errorhandler(Exception)
def on_generic_err(e : Exception):
  print(type(e), repr(e))
  return {"error": str(e)}, EC_GENRC

