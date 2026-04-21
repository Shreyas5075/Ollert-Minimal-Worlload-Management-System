from flask import Blueprint

from ollert.config import PROF_TBL_TITLE
from ollert.data import sb_me_get_user_id
from ollert.data.table import (
  Profile,
  Filter,
  sb_get_records,
  sb_upsert_records,
  STAT_DEFLT_ACTV,
  STAT_DEFLT_INACTV,
  PERMS_ADMN,
  PERMS_NORM
)
from ollert.route.admin import require_admin
from ollert.route.request import (
  parse_request,
  parse_queries,
  is_query_true
)

bp_profile = Blueprint("profile", __name__)

@bp_profile.route("", methods=["GET"])
@require_admin
def get_all_profiles() -> list[Profile]:
  acc_token, = parse_request()
  # filters
  filters = []
  active, admin = parse_queries("active", "admin")
  if active:
    status = STAT_DEFLT_ACTV if is_query_true(active) else STAT_DEFLT_INACTV
    filters.append(status)
  if admin:
    perms = PERMS_ADMN if is_query_true(admin) else PERMS_NORM
    filters.append(perms)

  profiles = sb_get_records(acc_token, PROF_TBL_TITLE, filters)
  return profiles

@bp_profile.route("/<user_id>", methods=["GET"])
def get_profile(user_id : str) -> list[Profile]:
  acc_token, = parse_request()
  # filters
  filters = [Filter(
    col_name = "user_id",
    values = [user_id]
  )]

  profile = sb_get_records(acc_token, PROF_TBL_TITLE, filters)
  return profile

@bp_profile.route("/<user_id>", methods=["PATCH"])
@require_admin
def update_profile(user_id : str) -> str:
  acc_token, is_active, is_admin = parse_request("is_active", "is_admin")
  # gets user's current profile
  filters = [Filter(
    col_name = "user_id",
    values = [user_id]
  )]
  profile = sb_get_records(acc_token, PROF_TBL_TITLE, filters)[0]

  # updates user's profile
  profile["is_active"] = is_query_true(is_active)
  profile["is_admin"] = is_query_true(is_admin)
  sb_upsert_records(acc_token, PROF_TBL_TITLE, [profile])

  return "Updated profile successfully."

@bp_profile.route("/me", methods=["GET"])
def me_get_profile() -> list[Profile]:
  acc_token, = parse_request()
  user_id = sb_me_get_user_id(acc_token)
  # filters
  filters = [Filter(
    col_name = "user_id",
    values = [user_id]
  )]

  profile = sb_get_records(acc_token, PROF_TBL_TITLE, filters)
  return profile

