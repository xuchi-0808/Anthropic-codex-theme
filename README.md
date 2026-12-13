<h1 align="center">Anthropic Codex Theme</h1>

<p align="center">
  <strong>简体中文</strong> · <a href="./README.en.md">English</a>
</p>

## Claude Desktop Serif

这套主题让 Codex 桌面端的侧边栏和聊天正文都使用衬线字体。英文优先用 Charter，简体中文优先用宋体，代码跟随系统等宽字体。

1. 在 **Settings → Appearance** 中找到 **Light Theme**，点 **Import**，粘贴下方的浅色导入文本。
2. 在 **Dark Theme** 中导入深色文本。跟随系统切换外观时，两套设置会分别生效。
3. 把 **UI font size** 设为 **15 px**，**Code font size** 设为 **13 px**。这两个字号需要单独设置。

克隆后也可以用浏览器直接打开 `docs/zh/index.html`，预览这台电脑上的中英文字体并复制主题。

[浅色导入文本](./share/claude-desktop-serif-light.txt)

```text
codex-theme-v1:{"codeThemeId":"codex","variant":"light","theme":{"accent":"#CA7554","accentSource":"custom","contrast":25,"fonts":{"code":null,"content":"\"Charter\", \"Iowan Old Style\", \"Songti SC\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", \"Noto Serif SC\", serif","ui":"\"Charter\", \"Iowan Old Style\", \"Songti SC\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", \"Noto Serif SC\", serif"},"ink":"#38342E","opaqueWindows":true,"semanticColors":{"diffAdded":"#739245","diffRemoved":"#C37967","skill":"#CA7554"},"surface":"#F8F6F1"}}
```

[深色导入文本](./share/claude-desktop-serif-dark.txt)

```text
codex-theme-v1:{"codeThemeId":"codex","variant":"dark","theme":{"accent":"#CA7554","accentSource":"custom","contrast":55,"fonts":{"code":null,"content":"\"Charter\", \"Iowan Old Style\", \"Songti SC\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", \"Noto Serif SC\", serif","ui":"\"Charter\", \"Iowan Old Style\", \"Songti SC\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", \"Noto Serif SC\", serif"},"ink":"#E8E4DC","opaqueWindows":true,"semanticColors":{"diffAdded":"#7FA84A","diffRemoved":"#C37967","skill":"#CA7554"},"surface":"#1E1D1B"}}
```

### 在新电脑上检查字体

主题保存字体名称。实际字形取决于系统已启用的字体。英文依次尝试 Charter、Iowan Old Style。简体中文依次尝试 Songti SC、Noto Serif CJK SC、Source Han Serif SC、Noto Serif SC，最后由系统选择衬线字体。

- **macOS** 在「字体册」中检查 Charter 和宋体（Songti SC），按需下载或启用。
- **Windows** 缺少中文衬线字体时，可以下载 [Noto Serif CJK SC](https://github.com/notofonts/noto-cjk/tree/main/Serif/OTF/SimplifiedChinese)。选择 Regular 和 Bold 字重，右键单击 `.otf` 或 `.ttf` 文件并选择「安装」。
- **Linux** 把上述字体文件放入 `~/.local/share/fonts/`，运行 `fc-cache -f` 刷新字体缓存。

安装字体后重新打开 Codex。若只有侧栏变成衬线字体，检查当前浅色或深色主题的 **Content font** 是否和 **UI font** 一致。**Code font** 应为 **System**。

### 用配置文件迁移

也可以使用[完整桌面端配置示例](./settings/codex-desktop.example.toml)一次设置两套外观和字号。退出 Codex 后，将示例中的键合并到 `~/.codex/config.toml` 已有的 `[desktop]` 表下，分别替换对应的浅色、深色主题表及其子表，再重新打开应用。每个表名只保留一次，保留其余个人配置。

## 其他主题

原版 Anthropic 使用 [DM Sans](https://fonts.google.com/specimen/DM+Sans) 和 [JetBrains Mono](https://www.jetbrains.com/lp/mono/)。下方截图展示原版和其他配色。

| 主题 | 浅色 | 深色 |
|---|---|---|
| Anthropic | [Light](./share/claude-desktop-light.txt) | [Dark](./share/claude-desktop-dark.txt) |
| Catppuccin | [Latte](./share/catppuccin-latte.txt) | [Mocha](./share/catppuccin-mocha.txt) |
| Nord | [Light](./share/nord-light.txt) | [Dark](./share/nord-dark.txt) |
| Tokyo Night | [Light](./share/tokyo-night-light.txt) | [Dark](./share/tokyo-night-dark.txt) |
| Gruvbox | [Light](./share/gruvbox-light.txt) | [Dark](./share/gruvbox-dark.txt) |
| One | [Light](./share/one-light.txt) | [Dark](./share/one-dark.txt) |

| Codex 默认 | Anthropic | Catppuccin Mocha |
|:---:|:---:|:---:|
| ![default](./screenshots/codex_default.jpg) | ![anthropic](./screenshots/codex_anthropic.jpg) | ![catppuccin](./screenshots/codex_catppuccin.jpg) |

| Nord | Tokyo Night | Gruvbox | One Dark |
|:---:|:---:|:---:|:---:|
| ![nord](./screenshots/codex_nord.jpg) | ![tokyo-night](./screenshots/codex_tokyo-night.jpg) | ![gruvbox](./screenshots/codex_gruvbox.jpg) | ![one-dark](./screenshots/codex_one-dark.jpg) |

## 主题参数

| 主题 | 背景 (surface) | 文字 (ink) | 强调色 (accent) | 对比度 |
|---|---|---|---|---|
| Anthropic Light | `#F8F6F1` 暖白 | `#38342E` 暖黑 | `#CA7554` 铜色 | 25 |
| Anthropic Dark | `#1E1D1B` 碳黑 | `#E8E4DC` 暖白 | `#CA7554` 铜色 | 55 |
| Claude Desktop Serif Light | `#F8F6F1` 暖白 | `#38342E` 暖黑 | `#CA7554` 铜色 | 25 |
| Claude Desktop Serif Dark | `#1E1D1B` 碳黑 | `#E8E4DC` 暖白 | `#CA7554` 铜色 | 55 |
| Catppuccin Latte | `#EFF1F5` | `#4C4F69` | `#FE640B` 橙 | 20 |
| Catppuccin Mocha | `#1E1E2E` | `#CDD6F4` | `#FAB387` 桃 | 45 |
| Nord Light | `#ECEFF4` | `#2E3440` | `#5E81AC` 蓝 | 18 |
| Nord Dark | `#2E3440` | `#D8DEE9` | `#88C0D0` 冰蓝 | 40 |
| Tokyo Night Light | `#E1E2E7` | `#343B59` | `#2E7DE9` 蓝 | 20 |
| Tokyo Night | `#1A1B26` | `#C0CAF5` | `#7AA2F7` 蓝紫 | 50 |
| Gruvbox Light | `#FBF1C7` | `#3C3836` | `#D65D0E` 橙 | 22 |
| Gruvbox Dark | `#282828` | `#EBDBB2` | `#FE8019` 橙 | 45 |
| One Light | `#FAFAFA` | `#383A42` | `#4078F2` 蓝 | 15 |
| One Dark | `#282C34` | `#ABB2BF` | `#61AFEF` 蓝 | 45 |

## 文件

Codex 桌面端使用 `share/` 里的导入文本或 `settings/codex-desktop.example.toml`。`themes/` 和 `settings/public-fonts.example.json` 供 VS Code 使用。

```text
share/
  claude-desktop-light.txt      导入字符串 (light)
  claude-desktop-dark.txt       导入字符串 (dark)
  claude-desktop-serif-light.txt  中英文衬线导入字符串 (light)
  claude-desktop-serif-dark.txt   中英文衬线导入字符串 (dark)
  catppuccin-latte.txt          Catppuccin Latte
  catppuccin-mocha.txt          Catppuccin Mocha
  nord-light.txt                Nord Light
  nord-dark.txt                 Nord Dark
  tokyo-night-light.txt         Tokyo Night Light
  tokyo-night-dark.txt          Tokyo Night
  gruvbox-light.txt             Gruvbox Light
  gruvbox-dark.txt              Gruvbox Dark
  one-light.txt                 One Light
  one-dark.txt                  One Dark
themes/
  *.json                        对应完整 VS Code 主题
src/
  theme-spec.mjs                主题源定义
```

## 构建

```bash
npm run build      # 同步主题、导入文本、桌面配置示例、双语 README 和网页
npm run validate   # 比对现有文件与主题源，检查字体和各个复制入口
```
