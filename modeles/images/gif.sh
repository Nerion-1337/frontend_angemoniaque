#!/bin/sh
# SVG (svg.json, un seul article) → GIF 256×256 : sh gif.sh <dossier>. Étapes : node png.mjs <dossier> (Playwright), puis ce script dans un conteneur `alpine`.
# 300 Ko au plus (limite de la boutique) : images différentielles, pertes légères de gifsicle.
apk add -q ffmpeg gifsicle; cd "$1" || exit 1
ffmpeg -v error -y -framerate 100/15 -i png/%02d.png -vf "scale=256:256:flags=lanczos,split[a][b];[a]palettegen=max_colors=${2:-256}:stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle" -loop 0 brut.gif
gifsicle -O3 --lossy=${3:-20} brut.gif -o anime.gif; ls -l anime.gif
