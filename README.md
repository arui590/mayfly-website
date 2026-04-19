# 蜉蝣阁

短暂生命，永恒文字。

一个简洁现代的小说网站，支持自动发布。

## 🎯 功能特点

- ✨ 简洁现代的界面设计
- 📱 响应式布局，支持手机和电脑
- 🔄 自动发布：你只需要写小说，网站自动更新
- 🚀 部署在 GitHub Pages，完全免费

## 📖 如何使用

### 方式一：Fork 项目（推荐）

1. 点击右上角 **Fork** 按钮，复制这个仓库到你的 GitHub
2. 在你的仓库中启用 GitHub Pages（Settings → Pages → Source: main branch）
3. 等待 1-2 分钟，你的网站就上线了！

### 方式二：手动部署

1. 下载项目文件
2. 上传到你的 GitHub 仓库
3. 启用 GitHub Pages

## ✍️ 如何更新小说

### 1. 添加新小说

在 `novels-source/` 目录下创建小说文件夹：

```
novels-source/
├── 我的小说/
│   ├── info.json
│   ├── 第一章.txt
│   ├── 第二章.txt
│   └── ...
```

### 2. 编辑 info.json

```json
{
  "title": "小说标题",
  "author": "作者名",
  "cover": "📚",
  "description": "小说简介"
}
```

### 3. 创建章节文件

每一章是一个 `.txt` 文件，文件名就是章节标题。

例如 `第一章.txt`：
```
这是第一章的内容。

每一个段落用空行分隔。

这样会自动转换成网页格式。
```

### 4. 提交更新

```bash
git add .
git commit -m "添加新小说"
git push
```

GitHub Actions 会自动：
- 运行发布脚本
- 生成网页
- 更新网站

## 📁 目录结构

```
├── index.html          # 首页（小说列表）
├── chapters.html       # 章节列表页
├── read.html          # 阅读页面
├── style.css          # 样式文件
├── novels.js          # 自动生成的小说数据
├── novels-source/     # 你的小说放这里
│   └── [小说文件夹]/
├── scripts/
│   └── publish.py     # 发布脚本
└── .github/
    └── workflows/
        └── publish.yml # 自动发布配置
```

## 🛠️ 本地开发

如果你想在本地预览：

```bash
# 安装 Python 依赖
pip install markdown

# 运行发布脚本
python scripts/publish.py

# 使用 Python 启动本地服务器
python -m http.server 8000
```

然后访问 http://localhost:8000

## ⚙️ 自定义

### 修改网站名称

编辑 `index.html` 和 `chapters.html` 中的标题：
```html
<h1 class="logo">蜉蝣阁</h1>
```

### 修改颜色

编辑 `style.css` 中的 `:root` 变量：
```css
:root {
  --primary: #2d3436;
  --accent: #74b9ff;
  /* ... */
}
```

## 📝 许可

MIT License - 随意使用和修改。

---

祝你写作愉快 ✨
