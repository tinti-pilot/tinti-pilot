#!/usr/bin/env bash
# Telepítő szkript a Weboldal Telepítő varázsló szerverre állításához.
# Használat: ./install.sh
#   Opcionálisan port megadható: PORT=8080 ./install.sh

set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

APP_NAME="tinti-pilot"
DEFAULT_PORT=3000
MIN_NODE_MAJOR=18

info()  { echo "==> $1"; }
error() { echo "HIBA: $1" >&2; }

# 1. Node.js ellenőrzése, szükség esetén telepítési javaslat
if ! command -v node >/dev/null 2>&1; then
  error "Node.js nincs telepítve."
  if command -v apt-get >/dev/null 2>&1; then
    read -r -p "Telepítsük a Node.js 20 LTS-t most (sudo szükséges)? [y/N] " reply
    if [[ "${reply:-}" =~ ^[Yy]$ ]]; then
      curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
      sudo apt-get install -y nodejs
    else
      error "Telepítsd a Node.js 20 LTS-t: https://nodejs.org/ majd futtasd újra ezt a szkriptet."
      exit 1
    fi
  elif command -v brew >/dev/null 2>&1; then
    read -r -p "Telepítsük a Node.js 20 LTS-t most Homebrew-val? [y/N] " reply
    if [[ "${reply:-}" =~ ^[Yy]$ ]]; then
      brew install node@20
    else
      error "Telepítsd a Node.js 20 LTS-t: https://nodejs.org/ majd futtasd újra ezt a szkriptet."
      exit 1
    fi
  else
    error "Telepítsd a Node.js 20 LTS-t innen: https://nodejs.org/ majd futtasd újra ezt a szkriptet."
    exit 1
  fi
fi

NODE_MAJOR="$(node -v | sed 's/^v//' | cut -d. -f1)"
if [ "$NODE_MAJOR" -lt "$MIN_NODE_MAJOR" ]; then
  error "Node.js $MIN_NODE_MAJOR vagy újabb szükséges (jelenlegi verzió: $(node -v))."
  exit 1
fi
info "Node.js $(node -v) rendben."

# 2. Port bekérése (env változóból is jöhet: PORT=8080 ./install.sh)
PORT="${PORT:-}"
if [ -z "$PORT" ]; then
  read -r -p "Melyik porton fusson a weboldal? [$DEFAULT_PORT] " port_input
  PORT="${port_input:-$DEFAULT_PORT}"
fi
export PORT
info "A weboldal a(z) $PORT porton fog futni."

# 3. Függőségek telepítése
info "Függőségek telepítése (ez eltarthat egy percig)..."
npm install

# 4. Production build
info "Production build készítése..."
npm run build

# 5. Adat- és feltöltési mappák létrehozása
mkdir -p data public/uploads

# 6. PM2 telepítése, ha még nincs (ez tartja életben a szervert háttérben)
if ! command -v pm2 >/dev/null 2>&1; then
  info "PM2 telepítése (a weboldal háttérben futtatásához és összeomlás esetén automatikus újraindításához)..."
  npm install -g pm2
fi

# 7. Alkalmazás indítása / újraindítása PM2-vel
info "Weboldal indítása PM2-vel..."
pm2 start ecosystem.config.js --update-env
pm2 save

echo
info "Kész! A weboldal fut: http://localhost:$PORT"
echo
echo "Hasznos PM2 parancsok:"
echo "  pm2 status               - fut-e az alkalmazás"
echo "  pm2 logs $APP_NAME        - élő naplók"
echo "  pm2 restart $APP_NAME     - újraindítás"
echo "  pm2 stop $APP_NAME        - leállítás"
echo
echo "Ahhoz, hogy a szerver újraindítása után is automatikusan elinduljon a weboldal, futtasd:"
echo "  pm2 startup"
echo "majd másold ki és futtasd a kiírt sudo parancsot, végül mentsd el az állapotot:"
echo "  pm2 save"
