import psutil
import os
import glob
from flask import Flask, jsonify, send_from_directory, request
from flask_cors import CORS

LOG_FOLDER = '/var/log'

app = Flask(__name__, static_folder='/usr/share/pulsemon/frontend', static_url_path='/')
CORS(app)

def get_process_ram_top(n=5):
    # Return most RAM-hungry processes
    p_list = []
    for p in psutil.process_iter(['pid', 'name', 'memory_info']):
        try:
            mem = p.info['memory_info'].rss / (1024*1024) # MB
            p_list.append({'pid': p.info['pid'], 'name': p.info['name'], 'ram_mb': mem})
        except Exception:
            continue
    top = sorted(p_list, key=lambda x: x['ram_mb'], reverse=True)[:n]
    return top

def get_storage():
    partitions = psutil.disk_partitions()
    usage = []
    for p in partitions:
        try:
            u = psutil.disk_usage(p.mountpoint)
            usage.append({'mount': p.mountpoint, 'fs': p.fstype, 'used': u.used, 'total': u.total, 'percent': u.percent})
        except Exception:
            continue
    return usage

def list_log_files():
    files = glob.glob(LOG_FOLDER + '/*.log')
    files += [f for f in [LOG_FOLDER + '/syslog', LOG_FOLDER + '/auth.log'] if os.path.exists(f)]
    named = [{'name': os.path.basename(f), 'path': f} for f in files]
    return named if named else [{'name': 'syslog', 'path': '/var/log/syslog'}]

def read_log(file, n=50):
    try:
        with open(file) as f:
            return f.readlines()[-n:]
    except Exception as e:
        return [f"ERROR: {e}"]

@app.route('/api/metrics')
def metrics():
    cpu = psutil.cpu_percent(interval=0.3)
    ram = psutil.virtual_memory().percent
    disk = psutil.disk_usage('/').percent
    procs = get_process_ram_top()
    storage = get_storage()
    alerts = []
    if cpu > 80:
        alerts.append(f"High CPU usage: {cpu:.1f}%")
    if ram > 90:
        alerts.append(f"High RAM usage: {ram:.1f}%")
    if disk > 90:
        alerts.append(f"Disk usage high: {disk:.1f}%")
    return jsonify({
        'cpu': cpu,
        'ram': ram,
        'disk': disk,
        'processes': procs,
        'storage': storage,
        'alerts': alerts
    })

@app.route("/api/logfiles")
def api_logfiles():
    return jsonify({'files': list_log_files()})

@app.route("/api/logs")
def api_logs():
    file = request.args.get('file', '/var/log/syslog')
    lines = int(request.args.get('lines', 100))
    loglines = read_log(file, lines)
    return jsonify({'file': file, 'lines': loglines})

@app.route("/api/alerts", methods=['GET', 'POST'])
def manage_alerts():
    # For demo, store in-memory - you'd want persistence for production!
    if not hasattr(app, "alerts_store"):
        app.alerts_store = []
    if request.method == 'POST':
        data = request.json or {}
        app.alerts_store.append(data)
        return jsonify({"ok": True, "alerts": app.alerts_store})
    return jsonify({"alerts": getattr(app, "alerts_store", [])})

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve_react(path):
    file_path = os.path.join(app.static_folder, path)
    if path and os.path.exists(file_path) and os.path.isfile(file_path):
        return send_from_directory(app.static_folder, path)
    return send_from_directory(app.static_folder, 'index.html')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
