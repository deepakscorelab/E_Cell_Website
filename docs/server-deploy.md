# Deploying next to an existing site (shared server)

Goal: run the new site in its own folder, on port 3001, with its own database, without touching
the old site (nginx on :80, Next.js on :3000, native Postgres on 127.0.0.1:5432).

## 1. Safety copy of the old site (read-only, nothing is changed)
    mkdir -p ~/backup-old && cd ~/backup-old
    sudo cp -a /etc/nginx ./nginx-config
    sudo tar czf var-www-ecell_website.tgz /var/www/ecell_website
    # database dump: use the old site's DB name/user (see its .env)
    # pg_dump -h 127.0.0.1 -U <user> <dbname> | gzip > old-db.sql.gz

## 2. Add swap (the image build needs more than the 2 GB of RAM)
    free -h | grep -i swap          # skip this step if swap is already >= 2G
    sudo fallocate -l 4G /swapfile && sudo chmod 600 /swapfile
    sudo mkswap /swapfile && sudo swapon /swapfile
    echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab

## 3. Get the code into a NEW folder
    cd ~ && git clone https://github.com/deepakscorelab/E_Cell_Website esummit27
    cd esummit27 && git checkout main      # after the PR is merged
    cp .env.example .env && chmod 600 .env && nano .env

## 4. Build and start (the first build takes several minutes)
    docker compose build web1
    docker compose up -d
    docker compose ps
    curl -I http://127.0.0.1:3001/E-Summit-27       # expect HTTP 200

## 5a. Public access with a domain: add a NEW nginx server block (leave existing ones alone)
    sudo nano /etc/nginx/sites-available/esummit27     # contents below
    sudo ln -s /etc/nginx/sites-available/esummit27 /etc/nginx/sites-enabled/
    sudo nginx -t && sudo systemctl reload nginx

    server {
        listen 80;
        server_name YOUR.DOMAIN.HERE;
        client_max_body_size 20m;
        location / {
            proxy_pass http://127.0.0.1:3001;
            proxy_http_version 1.1;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }
    }
    # HTTPS afterwards: sudo certbot --nginx -d YOUR.DOMAIN.HERE

## 5b. IP only: set HTTP_BIND=0.0.0.0 in .env, run `docker compose up -d`,
open http://SERVER_IP:3001/E-Summit-27 (port 3001 must be allowed by the firewall).

## Rollback
    cd ~/esummit27 && docker compose down        # add -v only to also delete the new database
    sudo rm /etc/nginx/sites-enabled/esummit27 && sudo systemctl reload nginx
The old site is never modified by any step above.
