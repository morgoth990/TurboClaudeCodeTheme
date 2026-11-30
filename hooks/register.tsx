import type { Register, ThemeColor, ThemeMessageRule, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Classic Turbo Vision-style text-mode palette.
const DESKTOP = '#1b277a'
const DESKTOP_DOT = '#4a58a8'
const WINDOW = '#122ca6'
const WINDOW_TEXT = '#e6eaf6'
const FRAME = '#f6f8fc'
const FRAME_INACTIVE = '#8f9cd4'
const ACCENT_YELLOW = '#ffe05a'
const DIALOG = '#c6cad0'
const DIALOG_TEXT = '#12151a'
const CYAN = '#6fe6f0'
// Dark gray for the app's side panels: the dialog gray, darkened so light text reads.
const PANEL = '#3a3d44'
// Hard, offset, unblurred shadow (black alpha 150, offset 9x7).
const SHADOW = { x: 9, y: 7, blur: 0, color: '#00000096' } as const

const { theme, problems } = makeColors({
  label: 'Turbo Vision Blue',
  only: 'dark',
  roles: { accent: '#2bb3bf', danger: '#ff7a7a', success: '#7df08a', warning: ACCENT_YELLOW, pro: '#d69bff' },
  dark: {
    gray: {
      anchors: {
        // The page and side panels, also drawn before the dither scene is up
        // (app start, before the first message): a dark gray, not blue.
        'surface-0': '#26282d',
        // Cards and dialog side columns (like the settings list): a darker gray.
        'surface-1': '#2f3238',
        'surface-2': PANEL,
        'surface-3': '#44474f',
        'text-primary': '#ffffff',
        'text-secondary': WINDOW_TEXT,
        'text-muted': '#9dabe0',
      },
      // The lightest stop: selected tabs, hovers and borders are veils of it in
      // dark mode. A mid gray instead of white keeps those veils dark.
      stops: { 0: '#8a8f99' },
    },
    git: {
      added: '#7df08a',
      removed: '#ff7a7a',
      modified: CYAN,
      merged: '#d69bff',
      conflicting: '#ffb05a',
    },
  },
})

// A window frame sliced in nine: blue fill, double white border, square corners.
function doubleFrame(fill: ThemeColor, line: ThemeColor) {
  return {
    viewBox: 48,
    slice: 12,
    paths: [
      { d: 'M0 0H48V48H0Z', color: fill },
      { d: 'M4 4H44V44H4Z', strokeWidth: 1.5, color: line },
      { d: 'M8 8H40V40H8Z', strokeWidth: 1.5, color: line },
    ],
  } as const
}

// A dialog frame: gray fill with one dark single border.
function singleFrame(fill: ThemeColor, line: ThemeColor) {
  return {
    viewBox: 48,
    slice: 12,
    paths: [
      { d: 'M0 0H48V48H0Z', color: fill },
      { d: 'M5 5H43V43H5Z', strokeWidth: 1.5, color: line },
    ],
  } as const
}

// A small window frame for short rows: blue fill, one light single border.
function rowFrame(fill: ThemeColor, line: ThemeColor) {
  return {
    viewBox: 16,
    slice: 5,
    paths: [
      { d: 'M0 0H16V16H0Z', color: fill },
      { d: 'M2.5 2.5H13.5V13.5H2.5Z', strokeWidth: 1.5, color: line },
    ],
  } as const
}

const windowRule: ThemeMessageRule = {
  color: WINDOW_TEXT,
  backgroundColor: WINDOW,
  fill: { vector: doubleFrame(WINDOW, FRAME) },
  shadow: SHADOW,
  radius: 0,
  paddingX: 22,
  paddingY: 18,
}

const dialogRule: ThemeMessageRule = {
  color: DIALOG_TEXT,
  backgroundColor: DIALOG,
  fill: { vector: singleFrame(DIALOG, DIALOG_TEXT) },
  shadow: SHADOW,
  radius: 0,
  paddingX: 18,
  paddingY: 14,
}

// The dithered desktop: a 2x2 checker of dots on the desktop blue, drawn as a
// still scene. The app's panels (side bars, message box, the area behind the
// messages) sit on it as a see-through dark gray veil.
const SCENE_NAME = 'dither'
const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs><pattern id="d" width="4" height="4" patternUnits="userSpaceOnUse">
<rect width="4" height="4" fill="${DESKTOP}"/>
<rect width="1" height="1" fill="${DESKTOP_DOT}"/>
<rect x="2" y="2" width="1" height="1" fill="${DESKTOP_DOT}"/>
</pattern></defs>
<rect width="1920" height="1080" fill="url(#d)"/>
</svg>`

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: SCENE_NAME, glass: { blur: 0, tint: PANEL, opacity: 0.6 } },
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Text: { fontFamily: ['sans'], fontSize: 15, lineHeight: 23 },
    Heading: { color: ACCENT_YELLOW, fontWeight: 'bold' },
    AssistantMessage: windowRule,
    UserMessage: dialogRule,
    // Tool and thinking rows: a small blue window with a single light border.
    ToolUse: {
      color: WINDOW_TEXT,
      fontFamily: ['mono'],
      backgroundColor: WINDOW,
      fill: { vector: rowFrame(WINDOW, FRAME_INACTIVE) },
      radius: 0,
      shadow: { x: 6, y: 5, blur: 0, color: '#00000096' },
      paddingX: 12,
      paddingY: 7,
    },
  },
}

export const register: Register = on => {
  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="A dithered blue desktop" />
  })

  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      // Older builds, or a style value out of range: keep colors and desktop.
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }

    if (!set.isDrawn) {
      // Often only means no app is attached yet; the look draws once one attaches.
      $.ui.log(set.reason)
    }

    // Clear a status line an earlier version of this mod left.
    $.ui.status(undefined)

    return next(e)
  })
}
