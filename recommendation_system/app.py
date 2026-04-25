import os
from flask import Flask, render_template, request, jsonify
import pandas as pd

app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
csv_path = os.path.join(BASE_DIR, 'songs.csv')
df = pd.read_csv(csv_path)

@app.route('/')
def index():
    genres = sorted(df['genre'].unique())
    return render_template('index.html', genres=genres)

@app.route('/recommend', methods=['POST'])
def recommend():
    selected_genre = request.json["genre"]
    recommendations = df[df['genre'] == selected_genre].head(5)
    default_image = "https://dummyimage.com/60x60/cccccc/000000&text=No+Image"
    out = []
    for _, row in recommendations.iterrows():
        out.append({
            'title': row['title'],
            'artist': row['artist'],
            'album_cover_url': row['album_cover_url'] if pd.notnull(row['album_cover_url']) else default_image,
            'spotify_url': row['spotify_url'] if pd.notnull(row['spotify_url']) else ''
        })
    return jsonify(out)

if __name__ == '__main__':
    app.run(debug=True)
