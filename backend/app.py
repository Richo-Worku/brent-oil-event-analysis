from flask import Flask
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

from routes.prices import *
from routes.changepoints import *
from routes.events import *

if __name__ == "__main__":
    app.run(debug=True)