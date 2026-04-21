import subprocess
import os
import sys

if __name__ == "__main__":
  os.chdir("ollert")
  try:
    subprocess.run([sys.executable, "-m", "flask", "--app", "app:create_app", "run"])
  except KeyboardInterrupt:
    pass

