from flask import Flask, render_template, request
import os
from datetime import datetime

app = Flask(__name__)

# Ordner für Aufnahmen
UPLOAD_FOLDER = "recordings"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Wörterliste
WORDS = ["Haus", "Baum", "Dreck"]

@app.route("/")
def index():
    return render_template("index.html", words=WORDS)

@app.route("/upload", methods=["POST"])
def upload():
    name = request.form.get("username", "Unbekannt")
    word = request.form.get("word", "Unbekannt")
    file = request.files["audio"]

    # Dateiname: Wort_Name_Zeitstempel.webm
    timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
    filename = f"{word}_{name}_{timestamp}.webm"
    filepath = os.path.join(UPLOAD_FOLDER, filename)

    file.save(filepath)
    return "OK"

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0")
