# 九域方舟 · 世界观设定集

面向朋友与外部读者的公开只读站点。内容来自项目当前世界观数据，集中展示：

- 三界起源与玩家身份
- 前三章主线
- 九位元素英雄
- 九座元素大陆
- 风语大陆「信标风路」与雷霆大陆「雷纹回路」

站点不包含内部编辑器、AI 生成入口、密码、下载接口或数据写入能力。

## 本地运行

```bash
npm install
npm run dev -- --hostname 127.0.0.1
```

## 验证

```bash
npm run lint
npm test
```

## GitHub Pages 静态构建

PowerShell：

```powershell
$env:GITHUB_PAGES_REPO='jiuyu-fangzhou-world'
$env:NEXT_PUBLIC_BASE_PATH='/jiuyu-fangzhou-world'
$env:NEXT_PUBLIC_SITE_URL='https://zhuoge-ouyang.github.io/jiuyu-fangzhou-world/'
npm run build:static
```

## 数据来源

公开内容快照位于 `content/world.json` 与 `content/continents.json`。更新设定时，应从主项目已确认的版本重新复制，再执行完整构建与只读测试。
