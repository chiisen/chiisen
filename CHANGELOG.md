# CHANGELOG

所有對此專案的重大變更都將記錄在這個檔案中。

格式基於 [Keep a Changelog](https://keepachangelog.com/zh-TW/1.1.0/)，
並且本專案遵循 [Semantic Versioning](https://semver.org/lang/zh-TW/)。

## [Unreleased]

### Fixed
- GitHub 統計卡收到無效 SVG 時改用另一個快取鍵重試一次，仍失敗時保留整組舊圖。
- 移除中英文 README 重複的 Python AI 生態介紹與 Trae 項目，並將文章分享的 Read More 連結改回文章網站。
- 修正英文版 README 中 Spec-Kit 的儲存庫名稱為 `spec-kit-todo`。
- 修正英文自我介紹的文法，並將中英文 MiniOC 介紹中的安全保證改為說明 Docker 容器的隔離作用。
- 中英文個人頁改用每天更新的 GitHub 統計卡與語言卡，四張圖片均通過驗證後才發布，失敗時保留上次成功版本。
- 修正中英文 GitHub 個人頁的打字動畫連結，改為開啟自己的開源作品網站。

### Changed
- 中英文個人頁的工具清單將 Windsurf 改為 Devin Desktop，並註明舊名。
- 學習清單的 Codex 筆記改標現用模型 GPT-6.2-Sol，並註明倉庫始於 GPT-5-Codex；CLine 改為官方拼法 Cline。
- mini_bot 參考連結改回 OpenClaw 官方倉庫，並註明舊名 Clawdbot、Moltbot。
- 將 `README_EN.md` 第 48 行的「Hermes-Agent 學習筆記」翻譯為英文。
- 將 `README_EN.md` 第 49 行的「MemPalace」相關描述翻譯為英文。
- 將 `README_EN.md` 第 50 行的「學習 Claude Code CLI 實作」翻譯為英文。
- 將 `README_EN.md` 第 51-52 行的「Superpowers 專案」相關描述翻譯為英文。
- 將 `README_EN.md` 第 53 行的「Flutter 學習筆記」描述翻譯為英文。
