# Fisch Wish Atlas — Media & Visual Research Archive

Thư mục này lưu trữ toàn bộ tư liệu hình ảnh đã kiểm chứng và danh mục video showcase chính thức phục vụ cho nền tảng **Fisch Wish Atlas**.

## Cấu trúc thư mục

```text
media-archive/
├── README.md               # Tài liệu mô tả và ghi nhận bản quyền
├── manifest.json           # Metadata đầy đủ (URL nguồn, ngày thu thập, dung lượng, bản quyền)
├── images/
│   ├── rods/               # 16 ảnh model Fishing Rod chính thức từ Fischipedia (PNG)
│   ├── showcase/           # 9 ảnh UI minigame & GIF Passive trong game (PNG/GIF)
│   └── relics/             # 9 ảnh biểu tượng Relic phục vụ Enchant Database & Builder (PNG)
└── videos/
    ├── catalog.json        # Dữ liệu JSON có cấu trúc của 48 video YouTube đã xác minh oEmbed
    └── CATALOG.md          # Danh mục video Showcase / Hướng dẫn / So sánh theo từng Rod
```

## Quy tắc bản quyền & Nguồn gốc

- **Hình ảnh Rod, UI, Passive & Relic**: Thu thập từ cộng đồng **Official Fisch Wiki (Fischipedia — `fischipedia.org`)** theo giấy phép **CC BY-SA 4.0**. Mọi tệp đều lưu kèm `sourceImageUrl`, `sourcePageUrl`, `attribution` và `dateRetrieved` (`2026-12-13`) trong `manifest.json`.
- **Video Showcase**: Không tải xuống hoặc phân phối lại tệp video có bản quyền. Toàn bộ video được nhúng qua trình phát chính thức của YouTube (`https://www.youtube.com/embed/VIDEO_ID`) với tiêu đề, tên kênh creator và liên kết gốc.
- **Chính sách dữ liệu**: Không sử dụng ảnh AI sinh giả để thay thế hình ảnh Rod thật. Những Rod chưa có GIF passive riêng trên Wiki được bổ sung video gameplay YouTube thực tế và ghi rõ trạng thái kiểm chứng.
