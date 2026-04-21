import os
import sys

sys.path.insert(0, os.path.abspath("../../ollert"))

# Configuration file for the Sphinx documentation builder.
#
# For the full list of built-in configuration values, see the documentation:
# https://www.sphinx-doc.org/en/master/usage/configuration.html

# -- Project information -----------------------------------------------------
# https://www.sphinx-doc.org/en/master/usage/configuration.html#project-information

project = 'ollert'
copyright = '2026, tomaustindev'
author = 'tomaustindev'
release = '1.0.1'

# -- General configuration ---------------------------------------------------
# https://www.sphinx-doc.org/en/master/usage/configuration.html#general-configuration

extensions = [
  "sphinx.ext.autodoc"
]

templates_path = ['_templates']
exclude_patterns = []



# -- Options for HTML output -------------------------------------------------
# https://www.sphinx-doc.org/en/master/usage/configuration.html#options-for-html-output

html_theme = 'sphinx_rtd_theme'
html_theme_options = {
  "collapse_navigation": False,
  "navigation_depth": 4
}

html_baseurl = "https://tomaustindev.github.io/ollert/"
html_static_path = ['_static']
html_use_index = True
html_split_index = False
html_permalinks = False

