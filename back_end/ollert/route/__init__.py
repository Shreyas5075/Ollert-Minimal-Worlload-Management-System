"""
Route package connects Flask paths to functions, bridging the gap between the front end and the back end.
"""

from flask import Flask, Blueprint

from ollert.route.error import bp_err
from ollert.route.auth import bp_auth
from ollert.route.profile import bp_profile
from ollert.route.role import bp_role
from ollert.route.assign import bp_assign

def route_app(app : Flask) -> None:
  """
  Routes a specified app to certain paths like \"/auth\" and \"/profile\".

  :param app: Flask application that will be routed.
  """
  app.register_blueprint(bp_err)
  app.register_blueprint(bp_auth, url_prefix="/auth")
  app.register_blueprint(bp_profile, url_prefix="/profile")
  app.register_blueprint(bp_role, url_prefix="/role")
  app.register_blueprint(bp_assign, url_prefix="/assign")

