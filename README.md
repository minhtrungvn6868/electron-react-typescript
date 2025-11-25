
# My App

Ứng dụng desktop sử dụng Electron, React, TypeScript và Vite.

## Cấu trúc dự án

- `src/react/`: Mã nguồn React frontend
- `src/electron/`, `main.electron.ts`: Mã nguồn Electron main process
- `src/preload.ts`: Preload script cho Electron
- `public/`: Tài nguyên tĩnh
- `dist/`: Thư mục build

## Scripts

| Lệnh                | Mô tả                                    |
|---------------------|-------------------------------------------|
| `npm run dev:react` | Chạy Vite dev server cho React frontend   |
| `npm run dev:electron` | Biên dịch Electron main process ở chế độ watch |
| `npm run start`     | Khởi động ứng dụng Electron (dev/prod)    |
| `npm run build:react` | Build React frontend                     |
| `npm run build:preload` | Build preload script                    |
| `npm run build`     | Build toàn bộ project (React + preload)   |
| `npm run lint`      | Kiểm tra code với ESLint                  |
| `npm run preview`   | Xem thử build React                       |
| `npm run package`   | Đóng gói app với electron-builder         |

## Cài đặt

```bash
npm install
```

## Phát triển

1. Chạy frontend React:
   ```bash
   npm run dev:react
   ```
2. Biên dịch main process Electron:
   ```bash
   npm run dev:electron
   ```
3. Mở ứng dụng Electron:
   ```bash
   npm run start
   ```

## Build & Đóng gói

Build toàn bộ project:
```bash
npm run build
```

Đóng gói app (tạo file cài đặt):
```bash
npm run package
```

## Phụ thuộc chính

**dependencies:**

- react
- react-dom

**devDependencies:**

- electron
- electron-builder
- typescript
- vite
- @vitejs/plugin-react
- eslint và các plugin liên quan

## Cấu hình build electron-builder

```json
"build": {
  "appId": "com.example.yourapp",
  "productName": "YourApp",
  "files": [
    { "from": "dist/react", "to": ".", "filter": ["assets/**/*","index.html"] },
    "main.electron.ts",
    "package.json"
  ],
  "directories": {
    "output": "dist",
    "buildResources": "assets"
  }
}
```

## Tham khảo

- [Electron](https://www.electronjs.org/)
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)

