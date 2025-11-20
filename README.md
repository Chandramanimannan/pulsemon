# PulseMon

**PulseMon** is a real-time Linux server monitoring dashboard featuring a modern React UI, live system metrics, logs, alerts, and beautiful charts—all packaged for easy `apt install`.

---

## Features

- Real-time monitoring: CPU, RAM, disk, per-process usage, partition stats
- Modern React dashboard UI (MUI, Recharts)
- Log file viewing, dropdown for popular logs
- Alerts panel and thresholds
- Packaged as a `.deb`—single command install!

---

## Prerequisites

### For Development

- **Node.js** v18+ and npm (`apt install nodejs npm`)
- **Python** 3.8+ (`python3 --version`)
- **pip** for Python 3 (`apt install python3-pip`)
- (Debian/Ubuntu) **dpkg-deb** for packaging
- Git (optional but recommended)

### For Users/Install

- Ubuntu/Debian Linux (tested on Ubuntu 22.04+, Debian 12+)
- 200MB disk space
- Network port 5000 accessible for the dashboard

---

## Getting Started (Development)

**Clone your repo or copy code structure:**

or organize files as:


---

### 1. Build the React Frontend

cd frontend/
npm install
npm run build
- This creates a `build/` directory with production-ready UI.

---

### 2. Set Up Python Backend

**Install required Python modules:**


---

### 3. Local Testing (Development Mode)

**Backend API:**

cd backend/
python3 pulsemon.py

Should run on http://localhost:5000


- Copy your Python backend to `usr/bin/pulsemon.py`
- Copy React `build/*` to `usr/share/pulsemon/frontend/`

**Control file example:**


---

### 5. Install & Run (Production)

Copy `pulsemon.deb` to your target system, then:

sudo apt install ./pulsemon.deb
sudo systemctl daemon-reload
sudo systemctl start pulsemon
sudo systemctl enable pulsemon


- The service will now run automatically on boot.
- Open a browser at: `http://localhost:5000` (or the server’s IP).

---

## Upgrading

Rebuild the .deb after any change and `sudo apt reinstall ./pulsemon.deb`

---

## Troubleshooting

- **No UI, just HTML?** Make sure the frontend `/build` output is copied into the packaging folder before building the `.deb`.
- **No data in UI?** Check `/api/metrics` responds at `http://localhost:5000/api/metrics` and all dependencies installed.
- **Service won't start?** Run `python3 /usr/bin/pulsemon.py` manually for errors.

---

## Security Notice

- For production: Run behind a reverse proxy (e.g., Nginx) and secure with HTTPS.
- Default is no authentication for easy local server management—add user/auth for remote/multi-user!

---

## Credits

- Built with [React](https://reactjs.org/), [Material UI](https://mui.com/), [Recharts](https://recharts.org/), [Flask](https://flask.palletsprojects.com/), [psutil](https://psutil.readthedocs.io/)
- Author: [YOUR NAME/GITHUB HERE]

---

## License

MIT (or your license here)

---

## Screenshots

> Add relevant screenshots here for UI/metrics examples

---

**Happy Monitoring!**

