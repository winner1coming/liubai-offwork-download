# 留白 · 收工

清新的 Windows / macOS 桌面挂件，提供下班倒计时、工资进度、工时本和闭馆铃。

**公开下载：https://winner1coming.github.io/liubai-offwork-download/**

macOS 13+（Apple Silicon / Intel 通用）；Windows 10/11 x64（独立 EXE，无需安装 Python）。
当前版本 1.1.1 为未签名/未公证内测版，系统可能显示开发者验证提示。

铃声响起时“关闭本次”只停一次；若要一直不提醒，请在设置中关闭铃声开关。
Mac 隐藏后可从 Dock 恢复，Windows 最小化后可从任务栏恢复。
记录和工资只保存在各自电脑，安装包不含个人设置或工时。

Windows 采用原生 Tk 窗口及打包运行环境，Mac 使用 SwiftUI/AppKit。
desktop-sources-1.1.1.b64 是经过允许列表筛选的公开源码压缩包，解码后包含两端代码、测试、原创图标和网站源码。
GitHub Actions 在 Windows 和 macOS 上分别测试、打包，再校验发布文件并部署 Pages。
