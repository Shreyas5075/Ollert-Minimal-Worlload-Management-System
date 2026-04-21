import subprocess
import os
import sys
from pathlib import Path

if __name__ == "__main__":
  base = Path(__file__).parent

  # regenerates '.rst' files
  source = base / "sphinx" / "source"
  for rst in source.glob("*.rst"):
    if rst.name != "index.rst":
      rst.unlink()

  subprocess.run([sys.executable, "-m", "sphinx.ext.apidoc", "-e", "-f", "-o", str(source), str(base / "ollert")], check=True)

  # manually changes modules header
  modules_rst = source / "modules.rst"
  lines = modules_rst.read_text().splitlines()
  lines[0] = "Packages & Modules"
  lines[1] = "=================="
  modules_rst.write_text("\n".join(lines))

  # builds html page from '.rst' files
  sphinx = base / "sphinx"
  os.chdir(sphinx)
  subprocess.run(["make", "clean"], check=True)
  subprocess.run(["make", "html"], check=True)

