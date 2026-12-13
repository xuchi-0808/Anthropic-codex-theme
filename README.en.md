<h1 align="center">Anthropic Codex Theme</h1>

<p align="center">
  <a href="./README.md">简体中文</a> · <strong>English</strong>
</p>

## Claude Desktop Serif

This pair uses serif fonts in the Codex desktop sidebar and chat. It prefers Charter for English and Songti SC for Simplified Chinese. Code uses the system monospace font.

1. In **Settings → Appearance**, choose **Import** on the **Light Theme** card and paste the light string.
2. Import the dark string on the **Dark Theme** card. Codex stores the two appearances separately.
3. Set **UI font size** to **15 px** and **Code font size** to **13 px**. These sizes are separate desktop settings.

After cloning, open `docs/index.html` in a browser to preview the fonts on this computer and copy either theme.

[Light import string](./share/claude-desktop-serif-light.txt)

```text
codex-theme-v1:{"codeThemeId":"codex","variant":"light","theme":{"accent":"#CA7554","accentSource":"custom","contrast":25,"fonts":{"code":null,"content":"\"Charter\", \"Iowan Old Style\", \"Songti SC\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", \"Noto Serif SC\", serif","ui":"\"Charter\", \"Iowan Old Style\", \"Songti SC\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", \"Noto Serif SC\", serif"},"ink":"#38342E","opaqueWindows":true,"semanticColors":{"diffAdded":"#739245","diffRemoved":"#C37967","skill":"#CA7554"},"surface":"#F8F6F1"}}
```

[Dark import string](./share/claude-desktop-serif-dark.txt)

```text
codex-theme-v1:{"codeThemeId":"codex","variant":"dark","theme":{"accent":"#CA7554","accentSource":"custom","contrast":55,"fonts":{"code":null,"content":"\"Charter\", \"Iowan Old Style\", \"Songti SC\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", \"Noto Serif SC\", serif","ui":"\"Charter\", \"Iowan Old Style\", \"Songti SC\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", \"Noto Serif SC\", serif"},"ink":"#E8E4DC","opaqueWindows":true,"semanticColors":{"diffAdded":"#7FA84A","diffRemoved":"#C37967","skill":"#CA7554"},"surface":"#1E1D1B"}}
```

### Check the fonts on a new computer

The theme stores font names. Each character uses a font available on the current system. The stack starts with Charter and Iowan Old Style, then tries Songti SC, Noto Serif CJK SC, Source Han Serif SC and Noto Serif SC before falling back to the system serif font.

- **macOS** — Check that Charter and Songti SC are active in Font Book. Download or enable missing fonts there.
- **Windows** — For Simplified Chinese, download [Noto Serif CJK SC](https://github.com/notofonts/noto-cjk/tree/main/Serif/OTF/SimplifiedChinese) in Regular and Bold. Right-click the `.otf` or `.ttf` files and select **Install**.
- **Linux** — Copy the font files into `~/.local/share/fonts/` and refresh the font cache with `fc-cache -f`.

Reopen Codex after installing fonts. If only the sidebar uses a serif face, check that **Content font** matches **UI font** for the active theme. **Code font** should read **System**.

### Migrate with a configuration file

The [desktop configuration example](./settings/codex-desktop.example.toml) sets both appearances and font sizes in one place. Quit Codex, merge the keys into the existing `[desktop]` table in `~/.codex/config.toml`, and replace the corresponding light and dark theme tables and their subtables. Keep each table header unique and preserve other personal settings. Reopen Codex.

## Other themes

The original Anthropic pair uses [DM Sans](https://fonts.google.com/specimen/DM+Sans) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/). The gallery shows this original pair and the other palettes.

| Theme | Light | Dark |
|---|---|---|
| Anthropic | [Light](./share/claude-desktop-light.txt) | [Dark](./share/claude-desktop-dark.txt) |
| Catppuccin | [Latte](./share/catppuccin-latte.txt) | [Mocha](./share/catppuccin-mocha.txt) |
| Nord | [Light](./share/nord-light.txt) | [Dark](./share/nord-dark.txt) |
| Tokyo Night | [Light](./share/tokyo-night-light.txt) | [Dark](./share/tokyo-night-dark.txt) |
| Gruvbox | [Light](./share/gruvbox-light.txt) | [Dark](./share/gruvbox-dark.txt) |
| One | [Light](./share/one-light.txt) | [Dark](./share/one-dark.txt) |

| Codex Default | Anthropic | Catppuccin Mocha |
|:---:|:---:|:---:|
| ![default](./screenshots/codex_default.jpg) | ![anthropic](./screenshots/codex_anthropic.jpg) | ![catppuccin](./screenshots/codex_catppuccin.jpg) |

| Nord | Tokyo Night | Gruvbox | One Dark |
|:---:|:---:|:---:|:---:|
| ![nord](./screenshots/codex_nord.jpg) | ![tokyo-night](./screenshots/codex_tokyo-night.jpg) | ![gruvbox](./screenshots/codex_gruvbox.jpg) | ![one-dark](./screenshots/codex_one-dark.jpg) |

## Theme Specs

| Theme | Surface | Ink | Accent | Contrast |
|---|---|---|---|---|
| Anthropic Light | `#F8F6F1` warm ivory | `#38342E` warm dark | `#CA7554` muted copper | 25 |
| Anthropic Dark | `#1E1D1B` carbon | `#E8E4DC` warm ivory | `#CA7554` muted copper | 55 |
| Claude Desktop Serif Light | `#F8F6F1` warm ivory | `#38342E` warm dark | `#CA7554` muted copper | 25 |
| Claude Desktop Serif Dark | `#1E1D1B` carbon | `#E8E4DC` warm ivory | `#CA7554` muted copper | 55 |
| Catppuccin Latte | `#EFF1F5` | `#4C4F69` | `#FE640B` orange | 20 |
| Catppuccin Mocha | `#1E1E2E` | `#CDD6F4` | `#FAB387` peach | 45 |
| Nord Light | `#ECEFF4` | `#2E3440` | `#5E81AC` blue | 18 |
| Nord Dark | `#2E3440` | `#D8DEE9` | `#88C0D0` ice | 40 |
| Tokyo Night Light | `#E1E2E7` | `#343B59` | `#2E7DE9` blue | 20 |
| Tokyo Night | `#1A1B26` | `#C0CAF5` | `#7AA2F7` blue-violet | 50 |
| Gruvbox Light | `#FBF1C7` | `#3C3836` | `#D65D0E` orange | 22 |
| Gruvbox Dark | `#282828` | `#EBDBB2` | `#FE8019` orange | 45 |
| One Light | `#FAFAFA` | `#383A42` | `#4078F2` blue | 15 |
| One Dark | `#282C34` | `#ABB2BF` | `#61AFEF` blue | 45 |

## Files

Codex desktop uses the strings in `share/` or `settings/codex-desktop.example.toml`. The `themes/` directory and `settings/public-fonts.example.json` are for VS Code.

```text
share/
  claude-desktop-light.txt      Import string (light)
  claude-desktop-dark.txt       Import string (dark)
  claude-desktop-serif-light.txt  CJK-aware serif import string (light)
  claude-desktop-serif-dark.txt   CJK-aware serif import string (dark)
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
  *.json                        Full VS Code theme
src/
  theme-spec.mjs                Source of truth
```

## Rebuild

```bash
npm run build      # regenerate themes, share strings, desktop example, READMEs and pages
npm run validate   # check files, font settings and copy buttons against the theme source
```
