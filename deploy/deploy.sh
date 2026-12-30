#!/usr/bin/env bash
# Chạy trên VPS: lấy mã mới nhất, sao lưu dữ liệu, dựng và thay bản đang chạy.
# Nếu bản mới không chạy được thì tự quay về bản cũ.
set -euo pipefail

main() {
  cd /opt/imds
  exec 9>/var/lock/imds-deploy.lock
  flock -w 1200 9 || { echo "Đang có lần triển khai khác"; exit 1; }

  git fetch -q origin main
  git reset -q --hard origin/main
  echo "Phiên bản: $(git log -1 --format='%h %s')"

  dc() { docker compose -f docker-compose.prod.yml "$@"; }

  if [ -n "$(dc ps -q --status running db)" ]; then
    mkdir -p /opt/imds-backups && chmod 700 /opt/imds-backups
    local f="/opt/imds-backups/$(date +%F-%H%M%S).sql.gz"
    dc exec -T db pg_dump -U imds imds </dev/null | gzip > "$f"
    echo "Đã sao lưu: $f"
    ls -1t /opt/imds-backups/*.sql.gz | tail -n +15 | xargs -r rm --
  fi

  # Mở thử trang chủ 3 ngôn ngữ và trang quản trị.
  check() {
    local u
    for u in / /en /zh /admin; do
      dc exec -T app wget -qO /dev/null "http://127.0.0.1:3000$u" </dev/null || { echo "Trang $u bị lỗi"; return 1; }
    done
  }

  local old=""
  old=$(docker image inspect -f '{{.Id}}' imds-app:latest 2>/dev/null || true)
  [ -n "$old" ] && docker tag imds-app:latest imds-app:previous

  dc build app </dev/null
  if dc up -d --wait --wait-timeout 180 </dev/null && check; then
    git rev-parse HEAD > .git/imds-good
    echo "Triển khai thành công"
  else
    dc logs --tail 50 app </dev/null || true
    if [ -n "$old" ]; then
      echo "Bản mới lỗi, đang quay về bản cũ"
      # Trả cả mã nguồn, vì docker-compose cũng có thể đã đổi.
      [ -f .git/imds-good ] && git reset -q --hard "$(cat .git/imds-good)"
      docker tag imds-app:previous imds-app:latest
      dc up -d --no-build --wait --wait-timeout 180 </dev/null && check && echo "Đã quay về bản cũ"
    fi
    exit 1
  fi
}

main
exit
