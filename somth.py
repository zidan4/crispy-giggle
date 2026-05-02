import os
import sys
import datetime

def main():
    print("Hello, World!")
    print("Current date and time:", datetime.datetime.now())
    print("Python version:", sys.version)
    print("Current working directory:", os.getcwd())

if __name__ == "__main__":
    main()