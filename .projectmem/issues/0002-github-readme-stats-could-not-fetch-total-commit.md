# #0002 診斷公開 GitHub Readme Stats 中文卡 Could not fetch total commits，對照語系與 include_all_commits。

- 2026-12-12T18:59:29Z `issue`: 診斷公開 GitHub Readme Stats 中文卡 Could not fetch total commits，對照語系與 include_all_commits。 [README.md:245]
- 2026-12-12T19:00:21Z `attempt`: 唯讀對照：原中文卡 STALE 回傳錯誤，期間中英文關閉 include_all_commits 都正常。未改 README，同一中文 URL 快取刷新後顯示 14.1k，GitHub 圖片代理也有 commits 欄位。 (worked)
- 2026-12-12T19:00:26Z `fix`: 外部統計卡自行恢復，原網址 HIT 回傳 14.1k，GitHub 代理正常。未變更專案，無法確認上游失敗原因或排除復發。
