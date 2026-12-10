from controller import get_items, get_progress, post_save_item, post_save_progress, get_level, get_secrets, delete_progress
from flask import Flask, request, send_from_directory

app = Flask(__name__)

@app.route('/')
def home():
    return send_from_directory('static', 'index.html')

@app.route('/info/items')
def items():
    return get_items()

@app.route('/info/progress')
def progress():
    return get_progress()

@app.route('/save/item', methods=['POST'])
def save_item():
    return post_save_item(request.get_json())

@app.route('/save/progress', methods=['POST'])
def save_progress():
    return post_save_progress(request.get_json())

@app.route('/level')
def level():
    return get_level()

@app.route('/info/secrets')
def secrets():
    return get_secrets()

@app.route('/delete', methods=['DELETE'])
def delete():
    return delete_progress()

@app.route('/static/<path:filename>')
def serve_static(filename):
    return send_from_directory('static', filename)

if __name__ == '__main__':
    app.run(use_reloader=True, host='127.0.0.1', port=3000)