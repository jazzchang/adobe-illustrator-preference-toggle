# adobe-illustrator-preference-toggle 🎨

一个专为 Adobe Illustrator 设计的脚本工具，实现 **网页设计** 与 **印刷排版** 模式间的一键单位切换。

## 🚀 功能特性

通过运行对应的 `.jsx` 脚本，瞬间修改 Illustrator 全局首选项中的四项核心单位设置：

| 修改项 | 网页模式 (Web) | 印刷模式 (Print) |
| :--- | :--- | :--- |
| **常规 (rulerType)** | 像素 (Pixels) | 点 (Points) |
| **描边 (strokeUnits)** | 像素 (Pixels) | 点 (Points) |
| **文字 (text/units)** | 像素 (Pixels) | 点 (Points) |
| **东亚文字 (text/asianunits)** | 像素 (Pixels) | 点 (Points) |

*注：脚本运行后会同时同步修改当前已打开文档的标尺单位。*

---

## 📦 安装位置

将 `Units_To_Web.jsx` 和 `Units_To_Print.jsx` 放入对应的脚本文件夹：

### 🍎 macOS 路径
```text
/Applications/Adobe Illustrator [版本]/Presets/[语言]/Scripts
```

### 🪟 Windows 路径
```text
C:\Program Files\Adobe\Adobe Illustrator [版本]\Presets\[语言]\Scripts
```

---

## 🛠 使用方法

1.  将脚本放入上述文件夹后，重启 Illustrator。
2.  在顶部菜单栏选择：**文件 (File) > 脚本 (Scripts)**。
3.  点击 **Units_To_Web** 切换至像素模式，或点击 **Units_To_Print** 恢复点模式。

---
