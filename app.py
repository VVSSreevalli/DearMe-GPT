from flask import Flask, request, jsonify, send_from_directory
from ai import generate_reflection

app = Flask(__name__)


@app.route("/frontend/<path:filename>")
def frontend_files(filename):
    return send_from_directory("frontend", filename)


@app.route("/")
def home():
    with open("frontend/index.html", "r", encoding="utf-8") as file:
        return file.read()


@app.route("/reflect", methods=["POST"])
def reflect():

    data = request.json

    date = data["date"]
    title = data["title"]
    mood = data["mood"]
    diary = data["diary"]

    reflection = generate_reflection(
        date,
        title,
        mood,
        diary
    )

    return jsonify({
        "reflection": reflection
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)