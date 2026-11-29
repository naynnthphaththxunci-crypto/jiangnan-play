# 《江南》开发交接

- 从本仓库最新的 `main` 开始。用户指定现有完整美术大包为开发和发布基准。
- GitHub Pages 的正式试玩入口是 `preview/`。当前入口为 `preview/index.html`，同版备用入口为 `preview/fast.html`。这两个入口使用 `preview/ui-media-*.js` 和棋子素材模块。`preview/base.html` 是较早保留的完整包。
- `8721a07` 是最近一次棋子美术更新的基准提交。7 条母棋和 9 条子棋共 160 张，格内尺寸及偏移来自用户的 PSD。新增素材在 `preview/piece-items.js`、`preview/piece-producers.js` 和 `preview/diting-nest/`。纸扎箱母棋沿用旧图，两条子棋已更新。谛听窝 8–10 级暂沿用 7 级产出与冷却。
- 维护原存档键和棋子内部 ID，显示名可按策划调整。检查新档、旧档、棋盘贴图、新手教程和母棋解锁。验证通过后发布到独立的公开测试入口，给用户可分享的 HTTPS 地址，可用提交号作查询参数。
- 后续在 `game/web/` 的完整美术包上开发。用 `game/` 下的 `npm run build` 生成试玩版，开发组使用 `board-motion-tutorial` 分支。每次验证后，将这次 `game/dist/` 的完整内容发布到 GitHub Pages 的 `playtest/` 目录。公开测试从 `https://naynnthphaththxunci-crypto.github.io/jiangnan-play/playtest/` 进入，使用独立存档。正式 `preview/` 由用户另行决定发布时间。
