from flask import jsonify
from app import app
import pandas as pd

@app.route("/api/prices")
def get_prices():

    df = pd.read_csv("../outputs/prices.csv")

    return jsonify(
        df.to_dict(orient="records")
    )