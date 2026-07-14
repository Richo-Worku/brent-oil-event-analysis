from flask import jsonify
from app import app
import pandas as pd

@app.route("/api/events")
def get_events():

    df = pd.read_csv("../outputs/events.csv")

    return jsonify(
        df.to_dict(orient="records")
    )

@app.route("/api/dashboard-summary")
def dashboard_summary():

    return jsonify({
        "change_point_date": "2005-02-24",
        "price_before": 21.42,
        "price_after": 75.61,
        "percentage_change": 253,
        "events_analyzed": 15
    })