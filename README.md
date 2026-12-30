# Website iMDS

Next.js 16, Payload CMS 3, PostgreSQL 17. Ba ngôn ngữ: Việt (`/`), Anh (`/en`), Trung (`/zh`). Trang quản trị: `/admin`.

## Chạy trên máy cá nhân

Cần Docker và Node 22.23.5 trở lên (hoặc 24.22.3 trở lên).

```bash
cp .env.example .env          # điền DATABASE_URL, PAYLOAD_SECRET, SITE_URL=http://localhost:3000
docker compose up -d          # PostgreSQL, cổng 5439
npm install
npm run migrate               # tạo bảng
npm run seed                  # nạp nội dung mẫu (bỏ qua nếu đã có)
npm run dev                   # http://localhost:3000
```

Lần đầu mở `/admin`, hệ thống cho tạo tài khoản. Tài khoản đầu tiên là Quản trị.

## Đưa lên VPS

VPS cần Docker và khoảng 2 GB RAM trở lên để build. Trỏ tên miền về IP của VPS trước.

```bash
cp .env.example .env          # điền SITE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, DOMAIN
# VPS chưa có web server (Caddy tự cấp HTTPS):
docker compose -f docker-compose.prod.yml --profile caddy up -d --build
# VPS đã có Nginx: bỏ "--profile caddy", dùng mẫu deploy/nginx.conf
```

**Mở `/admin` và tạo tài khoản ngay sau khi chạy.** Trước lúc đó, ai vào trước cũng tạo được tài khoản Quản trị.

Bảng dữ liệu được tạo và cập nhật tự động khi ứng dụng khởi động. Cập nhật phiên bản mới: chép mã nguồn mới rồi chạy lại lệnh trên.

## Tự động cập nhật

Mỗi lần đẩy code lên nhánh `main`, GitHub Actions gọi VPS chạy `deploy/deploy.sh`: sao lưu database, dựng bản mới, tự quay về bản cũ nếu lỗi. Xem kết quả ở mục **Actions** trên GitHub.

Trên VPS, mã nguồn nằm ở `/opt/imds`, bản sao lưu ở `/opt/imds-backups` (giữ 14 bản gần nhất). Đừng sửa trực tiếp mã nguồn trên VPS vì lần cập nhật sau sẽ ghi đè. Mật khẩu nằm trong `/opt/imds/.env`.

### Đang tạm dùng địa chỉ IP

Web mở tại `http://72.60.79.228:8090`, cấu hình ở `deploy/nginx-ip.conf`. Trang quản trị bị chặn từ bên ngoài vì chưa có HTTPS. Để vào quản trị, chạy lệnh sau, giữ cửa sổ mở rồi vào `http://localhost:3017/admin`:

```bash
ssh -L 3017:127.0.0.1:3017 root@72.60.79.228
```

Khi có tên miền: dùng `deploy/nginx.conf` (đổi cổng thành 3017), chạy certbot, đổi `SITE_URL` trong `/opt/imds/.env`, chạy lại deploy, rồi gỡ cổng 8090.

## Sao lưu

```bash
docker compose -f docker-compose.prod.yml exec -T db pg_dump -U imds imds | gzip > imds-$(date +%F).sql.gz
docker compose -f docker-compose.prod.yml cp app:/app/uploads ./uploads-backup
```

Chạy hằng ngày bằng cron và lưu một bản ngoài VPS.

## Khi sửa cấu trúc dữ liệu

Sau khi thêm hoặc đổi trường trong `src/collections`, `src/globals`:

```bash
npm run generate                      # cập nhật kiểu TypeScript và import map
npm run migrate:create -- ten-thay-doi
npm run migrate
```

## Thư mục chính

| Đường dẫn | Nội dung |
|---|---|
| `src/collections`, `src/globals` | Cấu trúc dữ liệu và quyền trong admin |
| `src/app/(site)/[locale]` | Các trang của website |
| `src/i18n` | Đường dẫn và chữ giao diện 3 ngôn ngữ |
| `src/seed` | Nội dung ban đầu lấy từ profile |
| `uploads` | Ảnh và tài liệu tải lên (không đưa vào git) |
