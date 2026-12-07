# 猫小贤 · 个人作品集网站

文艺安静风格的个人简历 / 作品集网站。

## 文件说明

- `index.html`     → 首页（关于我 + 作品预览）
- `works.html`     → 作品页（支持分类筛选）
- `materials.html` → 资料页（可放简历、文件下载）
- `contact.html`   → 联系页
- `styles.css`     → 样式文件
- `script.js`      → 简单交互（菜单 + 筛选）

## 如何免费上线（推荐用 GitHub Pages）

### 第一步：注册 GitHub 账号
1. 打开 https://github.com
2. 注册一个账号（如果还没有的话）

### 第二步：创建仓库
1. 登录后点击右上角 「+」→ New repository
2. Repository name 填写：`你的用户名.github.io`  
   （例如你的用户名是 maoxiaoxian，就填 `maoxiaoxian.github.io`）
3. 选择 Public
4. 点击 Create repository

### 第三步：上传文件
1. 在新仓库页面点击 “uploading an existing file”
2. 把本文件夹里的所有文件（html、css、js）拖进去
3. 点击 Commit changes

### 第四步：开启 GitHub Pages
1. 进入仓库 → Settings → 左侧 Pages
2. Source 选择 “Deploy from a branch”
3. Branch 选 main，文件夹选 / (root)
4. 点击 Save

等待 1～3 分钟，访问：
**https://你的用户名.github.io**

即可看到网站。

---

## 以后如何修改内容

- 想改文字：用记事本打开对应的 .html 文件，找到文字直接改，保存后重新上传覆盖即可。
- 想换照片：把图片放到网站文件夹里，然后在 html 里把对应的占位区域改成 `<img src="图片文件名.jpg" alt="描述">`
- 想加作品：复制一个作品卡片的代码，改里面的文字即可。

有任何问题随时问我。