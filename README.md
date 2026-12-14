# DeepThink 对话网页（截图复刻）

复刻小黑盒帖子截图中「DeepThink」AI 对话网页的完整交互效果，含手机外壳，桌面/移动端自适应。

## 交互流程

欢迎页 → 输入问题并发送 → 弹出「需要先完成一个任务」→ 选「是」→ 自己填写答案 → 提交 → 「任务完成」→ 点「查看我的回答」→ 得到署名「本回答由你自己提供 · 0 元」的回答（核心讽刺点）。

## 部署

纯静态页面，无依赖，把 `index.html` 放到任意静态托管即可：

- **GitHub Pages**：仓库 Settings → Pages → Source 选 `main` 分支根目录，保存后访问 `https://<用户名>.github.io/deepthink-page/`
- 或拖到 Netlify / Vercel / 自己的 Nginx 目录

## 改 bug / 改文案

页面顶部 `<script>` 里的 `DATA` 对象集中了所有文案与配置，直接改对应字段即可：

- `banner` / `welcome` / `taskDesc` / `questionDesc` / `doneDesc` 等：文案
- `defaultQuestion` / `defaultAnswer`：默认问题与默认答案
- `thinkTime`：思考用时秒数
- `:root` CSS 变量：配色（主蓝 `--blue`、横幅渐变等）

交互逻辑在同文件下方：`askQuestion` → `showAnswerQuestion` → `submitAnswer` → `showAnswerPage`。
