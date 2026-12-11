# 时拼 · 时间记录

用 15 分钟一格记录每一天的手机网页应用（PWA）。数据只保存在本机浏览器（localStorage）。

## 功能
- **记录**：选好右侧的分类 / 子类，点或拖动时间格填色；当前时刻所在格子有绿色描边
- **日记**：当天汇总（已记录时长、各分类占比条）+ 按时间线合并的记录，可加备注
- **统计**：周 / 月 / 年的分类占比环形图和时长趋势（年视图按月合计，未来的日子不画）
- **分类管理**、深色模式（默认跟随系统）、导出 / 导入备份（覆盖或合并）

## 部署
纯静态文件，直接放到 GitHub Pages 即可；手机上「添加到主屏幕」后可离线使用。

## 文件
| 文件 | 说明 |
| --- | --- |
| `index.html` / `app.js` / `style.css` | 页面、逻辑、自定义样式 |
| `vendor/` | 本地化的第三方库：预编译的 Tailwind CSS、Chart.js 4.4.8、SortableJS 1.15.0（不再依赖 CDN） |
| `sw.js` | 离线缓存：页面和脚本网络优先（有网总是最新），vendor 缓存优先 |
| `manifest.json`、`icon-*.png` | 主屏幕图标与应用信息 |

## 修改样式后重新生成 Tailwind
`vendor/tailwind.css` 是根据 `index.html` 和 `app.js` 里用到的类名预先生成的。
如果新加了 Tailwind 类名，需要重新生成一次：

```bash
npm i -D tailwindcss@3
printf '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n' > /tmp/in.css
npx tailwindcss -c tailwind.config.js -i /tmp/in.css -o vendor/tailwind.css --minify
```
