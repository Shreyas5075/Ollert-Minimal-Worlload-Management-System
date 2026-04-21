"""
App module is the entry point to the Flask app.
"""
from flask import Flask

from ollert.route import route_app

def create_app() -> Flask:
  """
  Generates the pre-routed Ollert Flask app.

  :returns: App required by the \"--app\" flag when running Flask.
  """
  app = Flask(__name__)
  route_app(app)
  return app

