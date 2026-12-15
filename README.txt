Grade Calculator 1.4.0 / 桌面版构建工程（非安装包）

使用现有 V1.3 网站内容；保留 WAM、Unit Grade、Final Exam、My Units、备份和主题设置。
此工程需要在有网络的构建环境中生成 DMG 和 EXE；当前没有签名、公证或设备安装验证。

推荐方式：GitHub Actions 一次构建四种安装包
1. 登录 GitHub，创建一个新的公开仓库（Public），不勾选初始化 README。仓库公开意味着应用源码及构建产物可以被他人访问；这里不包含用户的个人浏览器成绩。若不愿公开源码，可以使用 Private 仓库构建，然后自行将安装包上传到可信文件托管服务并配置下载地址。
2. 解压本 ZIP。在 Mac 终端输入 cd 加空格，把解压后的工程文件夹拖入终端，回车。然后执行：
   git init
   git add .
   git commit -m "Desktop build"
   git branch -M main
   git remote add origin 你的GitHub仓库HTTPS地址
   git push -u origin main
   如果 GitHub 要求登录，请使用 GitHub CLI / GitHub Desktop 或按官方指引认证。若未配置 Git 用户名或邮箱，先按 Git 提示配置。
3. 在仓库 Actions 选择 Build desktop installers，再点击 Run workflow。公开仓库的成功构建会发布测试版 Release，并生成 Netlify-Website artifact；私有仓库仅生成安装包 artifacts，不会公开发布。
4. 在成功运行页面底部 Artifacts 下载 Netlify-Website，解压，将包含 index.html 的整个目录上传到原 Netlify 项目。下载页会直接链接该 Release 的 DMG/EXE。不要上传本工程 ZIP 到 Netlify。
5. 用实际 Mac/Windows 测试下载、安装、离线计算、数据迁移。GitHub Releases 在中国大陆的下载可用性无法保证；如需稳定访问可将安装包镜像到合规的文件托管服务，再修改 download.html 中 releaseBase。

Mac 本地构建（已安装 Node.js，联网）：npm install，然后 npm run dist:mac。Windows 本地构建：npm install，然后 npm run dist:win。产物在 dist/。

重要：Mac 安装包使用临时签名，未经过 Developer ID 签名及 Apple 公证。Windows 安装包未配置 Authenticode 签名，可能触发 SmartScreen。正式面向公众发布前应完成签名/公证并测试，不建议关闭系统安全保护。
桌面软件自带网页资源，成绩保存在桌面应用本地。原浏览器的数据不会自动迁移，请在网页 Settings 导出 JSON，再在桌面版导入。课程目录仍使用原版网络加载/缓存机制，首次搜索可能需要联网。原有网站和桌面版各自更新；桌面版当前没有自动更新器。
