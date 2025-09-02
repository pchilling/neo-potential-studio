# Steven Portfolio LINE Bot

一個整合 LIFF 的專業名片 LINE Bot，提供現代化的數位名片體驗。

## 🚀 功能特色

- **LIFF 整合**: 支援 LINE Login 和 LIFF 功能
- **Flex Message**: 美觀的 LINE 名片格式
- **智能回覆**: 根據關鍵字自動回覆相關資訊
- **多平台部署**: 支援本地開發和 Vercel 部署
- **響應式設計**: 適配各種裝置的網頁名片
- **雙設計版本**: 提供桌面版和手機卡片版兩種設計選擇

## 📁 專案結構

```
your-project/
├─ src/
│  ├─ index.html        # LIFF 名片頁面
│  └─ flex-card.json    # LINE Flex Message 名片
├─ api/
│  └─ webhook.js        # LINE Bot Webhook 處理
├─ package.json         # 專案依賴配置
├─ vercel.json          # Vercel 部署配置
└─ README.md            # 專案說明文件
```

## 🛠️ 技術架構

- **前端**: HTML5, CSS3, JavaScript (ES6+)
- **後端**: Node.js, Express.js
- **LINE API**: LINE Messaging API, LIFF SDK
- **部署**: Vercel (Serverless Functions)

## 📋 前置需求

- Node.js 18.0.0 或以上��本
- LINE Developer Console 帳號
- LINE Bot Channel
- LIFF App 設定

## 🚀 快速開始

### 1. 安裝依賴

```bash
npm install
```

### 2. 環境變數設定

建立 `.env` 檔案並設定以下變數：

```env
LINE_CHANNEL_SECRET=your_channel_secret
LINE_CHANNEL_ACCESS_TOKEN=your_channel_access_token
LIFF_ID=your_liff_id
```

### 3. 本地開發

```bash
npm run dev
```

伺服器將在 `http://localhost:3000` 啟動

### 4. 部署到 Vercel

```bash
# 安裝 Vercel CLI
npm i -g vercel

# 部署
vercel
```

## 🔧 配置說明

### LINE Bot 設定

1. 在 [LINE Developer Console](https://developers.line.biz/) 建立 Bot Channel
2. 取得 Channel Secret 和 Channel Access Token
3. 設定 Webhook URL: `https://your-domain.vercel.app/webhook`

### LIFF 設定

1. 在 LINE Developer Console 建立 LIFF App
2. 設定 Endpoint URL: `https://your-domain.vercel.app`
3. 更新 `src/index.html` 中的 `YOUR_LIFF_ID`

## 📱 使用方式

### LINE Bot 指令

- `名片` / `portfolio` - 顯示完整名片
- `聯絡` / `contact` - 顯示聯絡資訊
- `技能` / `skill` - 顯示專業技能

### LIFF 頁面功能

- 自動 LINE 登入整合
- 一鍵分享名片
- 加��聯絡人功能

## 🔒 安全性

- Webhook 簽名驗證
- 環境變數保護敏感資訊
- 錯誤處理和日誌記錄

## 📊 監控與維護

- 健康檢查端點: `/health`
- 詳細的錯誤日誌
- 自動重試機制

## 🤝 貢獻指南

1. Fork 專案
2. 建立功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交變更 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 開啟 Pull Request

## 📄 授權條款

本專案採用 MIT 授權條款 - 詳見 [LICENSE](LICENSE) 檔案

## 📞 聯絡資訊

- **開發者**: Steven
- **Email**: steven@example.com
- **網站**: steven.dev

## 🙏 致謝

- LINE Corporation 提供的 LINE Bot API 和 LIFF
- Vercel 提供的無伺服器部署平台
- 開源社群的支持和貢獻

---

⭐ 如果這個專案對您有幫助，請給我們一個 Star！
