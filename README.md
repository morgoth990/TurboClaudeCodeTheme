# Turbo Git look for Claude Code

This mod brings the look of [Turbo Git](#about-turbo-git), a Git client styled after the
character-cell tools of the early 90s, to Claude Code. It has two parts:

- a **look** for the Claude desktop and mobile apps, set by the mod when a session starts;
- a **color theme** for the Claude Code CLI in a terminal, picked with `/theme`.

## Desktop and mobile apps

![The Claude desktop app with the Turbo Git look](docs/images/desktop-chat.svg)

*Illustration of the look with a made-up example conversation.*

| Part | How it looks |
| --- | --- |
| Background | The dithered blue desktop: a checker of light dots on dark blue |
| Claude's replies | Blue windows with a double white border and square corners |
| Your messages | Gray dialogs with a single dark border |
| Tool calls | Small blue windows with a single light border and monospaced text |
| Headings | Bold yellow |
| Shadows | Hard, unblurred, offset down and to the right |

The look is dark only, like the classic text-mode palette: light text on blue. The colors
come from Turbo Git's classic theme; errors stay red, success green and warnings
amber/yellow. It follows your accessibility settings: with higher contrast or an
accessibility font turned on, the app draws plain rows. Permission prompts, questions and
the message box keep the app's own shape.

## Terminal

This part applies only if you run the Claude Code CLI (`claude`) in a terminal; the desktop
app is not affected. A terminal draws no background picture, borders or shadows, so the CLI
gets colors only:

1. In Claude Code, run `/theme` and pick **Turbo Git**. Text, the prompt border, diffs,
   status colors and your message background change to the Turbo Git palette.
2. Claude Code cannot change the terminal's own background. For the blue background, add
   [`extras/windows-terminal-scheme.json`](extras/windows-terminal-scheme.json) to the
   `schemes` list in Windows Terminal's `settings.json`, then pick **Turbo Git** under a
   profile's *Appearance → Color scheme*.

## Install

From GitHub:

```
/plugin marketplace add <owner>/<repo>
```

```
/plugin install turbogit-look@turbo-claude-code-theme
```

Replace `<owner>/<repo>` with the GitHub repository that holds this folder. From a local
clone, add the folder path as the marketplace instead. To try it without installing, start
Claude Code with `claude --plugin-dir <folder>`.

The look applies to every new session once the plugin is installed and enabled. Uninstall
or disable the plugin to go back to the default look.

## Troubleshooting

- **The app looks normal.** Check that the plugin is enabled, then start a new session.
  If a toast says *Desktop won't paint this theme*, a color fails the app's contrast check:
  open an issue with the toast text.
- **Messages have no borders or shadows, but the background is blue.** The app build does
  not support message styles yet; the mod falls back to colors and background only.
- **Turbo Git is missing from `/theme`.** Restart Claude Code once after installing the
  plugin.

## Contents

| Path | What it is |
| --- | --- |
| `hooks/register.tsx` | Sets the look (colors, dithered backdrop, message styles) at session start |
| `hooks/make-colors.js` | Color helper from Claude Code's plugin-authoring skill; leave it as is |
| `themes/turbogit.json` | Terminal color theme "Turbo Git" for the Claude Code CLI, picked with `/theme` |
| `extras/windows-terminal-scheme.json` | Optional Windows Terminal color scheme with the blue background |

## About Turbo Git

Turbo Git is a Windows Git client with a modern take on the classic DOS text-mode look:
double and single borders, hard shadows, a dithered blue background and the classic palette.
This mod borrows its palette and shapes; it contains no code from it.
