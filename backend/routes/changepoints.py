from flask import jsonify
from app import app
import json

@app.route("/api/change-point")
def get_change_point():

    with open(
        "../outputs/model_results.json"
    ) as f:
        data = json.load(f)

    return jsonify(data)