#!/bin/bash
# Reel de 12 s con música propia desde un post 1080×1350 (regla de la dueña, 02-01-2027: "siempre con música todos los post").
# Uso: scripts/reel-post.sh <imagen.jpg> <salida.mp4> [semilla]  (sin semilla usa el nombre del archivo: cada post, otra música)
# La música la sintetiza scripts/musica-post.py (sin canciones con derechos). Fondo vertical difuminado + acercamiento suave.
set -e
DIR=$(mktemp -d); trap 'rm -rf "$DIR"' EXIT
python3 "$(dirname "$0")/musica-post.py" "$DIR/pista.wav" 12 "${3:-$(basename "$2" .mp4)}"
ffmpeg -loglevel error -y -loop 1 -framerate 30 -i "$1" -i "$DIR/pista.wav" -filter_complex \
 "[0]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:5,eq=brightness=-0.15[bg];[0]scale=1080:1350,zoompan=z='1+0.04*on/360':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s=1080x1350:fps=30[fg];[bg][fg]overlay=0:285,format=yuv420p[v]" \
 -map "[v]" -map 1:a -t 12 -c:v libx264 -crf 20 -c:a aac -b:a 192k -movflags +faststart "$2"
echo "$2"
