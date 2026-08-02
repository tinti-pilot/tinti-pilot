# Weboldal Telepítő

Next.js alkalmazás, amely egy 5 lépéses varázslón vezeti végig a felhasználót
(design választás, céges adatok, képfeltöltés, előnézet), majd egy egyedi,
kész landing oldalt generál belőle.

## Telepítés szerverre

Friss Linux szerveren (Ubuntu/Debian) a leggyorsabb út:

```bash
git clone <repó-url> tinti-pilot
cd tinti-pilot
./install.sh
```

A szkript:

1. ellenőrzi (és szükség esetén segít telepíteni) a Node.js 20 LTS-t,
2. rákérdez a portra (alapértelmezett: 3000),
3. telepíti a függőségeket és elkészíti a production buildet,
4. telepíti a [PM2](https://pm2.keymetrics.io/)-t, ha még nincs a gépen,
5. elindítja a weboldalt PM2-vel, ami háttérben futtatja és
   összeomlás esetén automatikusan újraindítja.

Port megadható előre is: `PORT=8080 ./install.sh`

A telepítés után a weboldal elérhető: `http://<szerver-ip>:<port>`

### Automatikus indítás szerver-újraindítás után

```bash
pm2 startup
# másold ki és futtasd a kiírt sudo parancsot
pm2 save
```

### Hasznos PM2 parancsok

```bash
pm2 status            # fut-e az alkalmazás
pm2 logs tinti-pilot   # élő naplók
pm2 restart tinti-pilot
pm2 stop tinti-pilot
```

## Fejlesztői indítás (localhost)

```bash
npm install
npm run dev
```

Ezután nyisd meg: `http://localhost:3000`

## Adatok tárolása

- A telepítő varázslóval generált céges adatok a `data/sites.json` fájlba
  kerülnek.
- A feltöltött képek a `public/uploads` mappába kerülnek.

Ezek futásidőben jönnek létre, git alá nincsenek követve.
