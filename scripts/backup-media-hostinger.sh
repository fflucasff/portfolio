#!/bin/sh
set -eu
umask 077

base=${1:-"$HOME"}
destino="$base/lff-backups"

mkdir -p "$destino"
dia=$(LC_ALL=C date -u +%a)
temporario=$(mktemp "$destino/.uploads.XXXXXX")
trap 'rm -f -- "$temporario"' EXIT
trap 'exit 1' HUP INT TERM

tar -czf "$temporario" -C "$base" lff-uploads
tar -tzf "$temporario" >/dev/null
arquivo="$destino/$dia.tgz"
mv -f -- "$temporario" "$arquivo"
printf 'Backup de mídia LFF verificado: %s\n' "$arquivo"
