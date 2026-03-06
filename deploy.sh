#!/bin/bash
set -e

echo "============================================"
echo "  Logistic Regression Iris — EC2 Deployment"
echo "============================================"

APP_DIR="/home/ubuntu/logistic"
REPO_URL="https://github.com/albertcyriac04-lgtm/logicalregression.git"
BRANCH="main"

# 1. System update
echo "[1/6] Updating system packages..."
sudo apt-get update -y
sudo apt-get upgrade -y

# 2. Install dependencies
echo "[2/6] Installing Python3, pip, virtualenv, git..."
sudo apt-get install -y python3 python3-pip python3-venv git

# 3. Clone or pull repo
echo "[3/6] Setting up application code..."
if [ -d "$APP_DIR" ]; then
    echo "  -> Repository exists. Pulling latest..."
    cd "$APP_DIR"
    git pull origin "$BRANCH"
else
    echo "  -> Cloning repository..."
    git clone "$REPO_URL" "$APP_DIR"
    cd "$APP_DIR"
fi

# 4. Virtual environment
echo "[4/6] Setting up virtual environment..."
if [ ! -d "venv" ]; then
    python3 -m venv venv
fi
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt

# 5. Train model
echo "[5/6] Training model..."
python train.py

# 6. Stop existing process and start gunicorn
echo "[6/6] Starting application with gunicorn..."
# Kill any existing gunicorn process
pkill -f "gunicorn.*app:app" 2>/dev/null || true
sleep 2

# Start gunicorn in background
nohup venv/bin/gunicorn --bind 0.0.0.0:5000 --workers 2 --timeout 120 app:app > /tmp/logistic_app.log 2>&1 &

echo ""
echo "============================================"
echo "  Deployment Complete!"
echo "  App running at: http://$(curl -s ifconfig.me):5000"
echo "  Logs: /tmp/logistic_app.log"
echo "============================================"
