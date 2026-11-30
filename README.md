# Turbo Vision look for Claude Code

This mod gives Claude Code the look of the classic **Turbo Vision**-style text-mode
interfaces of the early 90s DOS IDEs and utilities: a dithered blue desktop, double and
single borders, hard shadows and the classic palette, in the Claude desktop and mobile apps.

## Desktop and mobile apps

![The Claude desktop app with the Turbo Vision look](docs/images/desktop-chat.svg)

*Illustration of the look with a made-up example conversation.*

| Part | How it looks |
| --- | --- |
| Background | The dithered blue desktop: a checker of light dots on dark blue |
| Side panels and message box | Dark gray over the desktop; selected tabs sit on a darker gray, not a light one |
| Behind the messages | A see-through dark gray veil, with the dither showing through |
| Claude's replies | Blue windows with a double white border and square corners |
| Your messages | Gray dialogs with a single dark border |
| Tool calls | Small blue windows with a single light border and monospaced text |
| Headings | Bold yellow |
| Shadows | Hard, unblurred, offset down and to the right |

The look is dark only, like the classic text-mode palette: light text on blue. Errors stay
red, success green and warnings amber/yellow. It follows your accessibility settings: with
higher contrast or an accessibility font turned on, the app draws plain rows. Permission
prompts, questions and the message box keep the app's own shape.

## Install

In Claude Code, add this repository by its git URL, then install the plugin:

```
/plugin marketplace add https://github.com/morgoth990/TurboClaudeCodeTheme.git
```

```
/plugin install turbo-vision-look@turbo-claude-code-theme
```

New sessions get the look; disable or uninstall the plugin to go back to the default.

## Troubleshooting

- **The app looks normal.** Check that the plugin is enabled, then start a new session.
  If a toast says *Desktop won't paint this theme*, a color fails the app's contrast check:
  open an issue with the toast text.
- **Messages have no borders or shadows, but the background is blue.** The app build does
  not support message styles yet; the mod falls back to colors and background only.
- **A reopened session shows plain messages.** The mod applies the look when the session
  starts, which happens when you send a message: send one and the whole conversation is
  restyled.

## Contents

| Path | What it is |
| --- | --- |
| `hooks/register.tsx` | Sets the look (colors, dithered backdrop, message styles) at session start |
| `hooks/make-colors.js` | Color helper from Claude Code's plugin-authoring skill; leave it as is |
