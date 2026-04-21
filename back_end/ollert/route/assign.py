from flask import Blueprint

from ollert.config import ASSIGN_TBL_TITLE
from ollert.data import sb_me_get_user_id
from ollert.data.table import (
  Assign,
  Filter,
  sb_get_records,
  sb_upsert_records,
  STAT_ASSIGN_ACTV,
  STAT_ASSIGN_INACTV
)
from ollert.route.admin import require_admin
from ollert.route.request import (
  parse_request,
  parse_queries,
  is_query_true
)

bp_assign = Blueprint("assign", __name__)

@bp_assign.route("", methods=["GET"])
@require_admin
def get_all_assigns() -> list[Assign]:
  acc_token, = parse_request()
  # filters
  filters = []
  active, user_id, role_id, = parse_queries("active", "user_id", "role_id")
  if active:
    status = STAT_ASSIGN_ACTV if is_query_true(active) else STAT_ASSIGN_INACTV
    filters.append(status)
  if user_id:
    filters.append(Filter(
      col_name = "user_id",
      values = [user_id]
    ))
  if role_id:
    filters.append(Filter(
      col_name = "role_id",
      values = [role_id]
    ))

  assigns = sb_get_records(acc_token, ASSIGN_TBL_TITLE, filters)
  return assigns

@bp_assign.route("", methods=["POST"])
@require_admin
def assign() -> str:
  assign_spec = Assign.__annotations__.keys()
  acc_token, *assign_vals = parse_request(*assign_spec)
  assign = dict(zip(assign_spec, assign_vals))

  sb_upsert_records(acc_token, ASSIGN_TBL_TITLE, [assign])
  return "Created assignment successfully."

@bp_assign.route("/<assign_id>", methods=["GET"])
def get_assign(assign_id : int) -> list[Assign]:
  acc_token, = parse_request()
  # filters
  filters = [Filter(
    col_name = "assign_id",
    values = [assign_id]
  )]

  assign = sb_get_records(acc_token, ASSIGN_TBL_TITLE, filters)
  return assign

@bp_assign.route("/me", methods=["GET"])
def me_get_assigns() -> list[Assign]:
  acc_token, = parse_request()
  user_id = sb_me_get_user_id(acc_token)
  # filters
  filters = []
  active, = parse_queries("active")
  if active:
    status = STAT_ASSIGN_ACTV if is_query_true(active) else STAT_ASSIGN_INACTV
    filters.append(status)
  if user_id:
    filters.append(Filter(
      col_name = "user_id",
      values = [user_id]
    ))

  assigns = sb_get_records(acc_token, ASSIGN_TBL_TITLE, filters)
  return assigns

