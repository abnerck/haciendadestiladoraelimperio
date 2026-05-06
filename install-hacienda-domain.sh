#!/usr/bin/env bash
set -euo pipefail

DOMAIN="haciendadestiladoraelimperio.com"
WWW_DOMAIN="www.haciendadestiladoraelimperio.com"
ROOT="/var/www/haciendadestiladoraelimperio"
PACKAGE="/home/abner/hacienda-dominio-deploy.tgz"
NGINX_SITE="/etc/nginx/sites-available/haciendadestiladoraelimperio"

if [[ ! -f "$PACKAGE" ]]; then
  echo "No existe $PACKAGE"
  exit 1
fi

sudo mkdir -p "$ROOT"
sudo tar -xzf "$PACKAGE" -C "$ROOT"
sudo chown -R www-data:www-data "$ROOT"
sudo find "$ROOT" -type d -exec chmod 755 {} \;
sudo find "$ROOT" -type f -exec chmod 644 {} \;

sudo tee "$NGINX_SITE" >/dev/null <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name $DOMAIN $WWW_DOMAIN;
    root $ROOT;
    index index.html;
    access_log /var/log/nginx/sites/haciendadestiladoraelimperio.log;

    location / {
        try_files \$uri \$uri/ /index.html;
    }

    location ~* \.(css|js|png|jpg|jpeg|gif|webp|svg|mp4|ico|xml|txt)$ {
        try_files \$uri =404;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
EOF

sudo ln -sf "$NGINX_SITE" /etc/nginx/sites-enabled/haciendadestiladoraelimperio
sudo nginx -t
sudo systemctl reload nginx

echo "Nginx activo en http://$DOMAIN"
echo "Cuando el DNS ya apunte al VPS, ejecuta:"
echo "sudo certbot --nginx -d $DOMAIN -d $WWW_DOMAIN"
