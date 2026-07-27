# Pour Destiny ❤️

Site romantique interactif créé avec React + Vite + Tailwind + Framer Motion.

## Démarrage local

```bash
npm install
npm run dev
```

## Photos

Déposez toutes vos photos dans :

```
public/images
```

Formats acceptés : `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, `.avif`

Elles sont détectées automatiquement au `npm run dev` / `npm run build`.

## Musique

Placez vos fichiers audio ici :

```
public/audio/romantic.mp3
public/audio/joyful.mp3
```

Si les fichiers locaux sont absents, le site utilise des pistes de secours en ligne.

## Date du compteur

Modifiez `src/config.js` :

```js
startDate: new Date(2024, 0, 1, 0, 0, 0),
// mois = 0 (janvier) à 11 (décembre)
```

## Déploiement sur Render

1. Poussez le projet sur GitHub
2. Sur [Render](https://render.com) : **New → Static Site**
3. Build command : `npm install && npm run build`
4. Publish directory : `dist`

Ou utilisez le fichier `render.yaml` inclus (Blueprint).

## Structure

```
src/
  components/   # sections & jeux
  data/         # textes & images générées
  hooks/        # musique & compteur
  config.js     # réglages faciles
public/
  images/       # vos photos
  audio/        # musiques
```
