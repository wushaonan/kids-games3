const svg = (content, viewBox = '0 0 120 120') => `<svg viewBox="${viewBox}" aria-hidden="true" focusable="false">${content}</svg>`;

const face = '<circle cx="45" cy="58" r="5" fill="#2f2a23"/><circle cx="75" cy="58" r="5" fill="#2f2a23"/><path d="M48 78c8 8 18 8 26 0" fill="none" stroke="#2f2a23" stroke-width="6" stroke-linecap="round"/>';

export const icons = {
  animals: {
    cat: svg('<circle cx="60" cy="64" r="36" fill="#ffcf5a"/><path d="M31 39 42 14l14 24M89 39 78 14 64 38" fill="#ffcf5a" stroke="#2f2a23" stroke-width="6" stroke-linejoin="round"/>' + face + '<path d="M60 66 54 72h12z" fill="#ff7b7b"/>'),
    dog: svg('<circle cx="60" cy="64" r="34" fill="#d79b63"/><ellipse cx="28" cy="58" rx="16" ry="28" fill="#8d5b36"/><ellipse cx="92" cy="58" rx="16" ry="28" fill="#8d5b36"/>' + face + '<circle cx="60" cy="68" r="8" fill="#2f2a23"/>'),
    duck: svg('<circle cx="60" cy="60" r="34" fill="#ffd85c"/><path d="M51 66h-28c-9 0-9-14 0-14h28z" fill="#ff9f43" stroke="#2f2a23" stroke-width="4"/>' + face),
    cow: svg('<circle cx="60" cy="64" r="36" fill="#fff"/><path d="M35 39c12-14 26-5 19 9-8 1-14-2-19-9zM79 77c14-4 23 8 11 18-10-2-14-8-11-18z" fill="#2f2a23"/>' + face + '<ellipse cx="60" cy="74" rx="18" ry="12" fill="#ffc5cf"/>'),
    sheep: svg('<circle cx="60" cy="62" r="34" fill="#fff"/><circle cx="36" cy="50" r="16" fill="#fff"/><circle cx="84" cy="50" r="16" fill="#fff"/><circle cx="60" cy="35" r="18" fill="#fff"/>' + face),
    bird: svg('<circle cx="60" cy="62" r="34" fill="#6ec6ff"/><path d="M88 59h20L88 72z" fill="#ffb23f"/><path d="M45 70c-10 5-19 1-23-8 14-6 24-3 31 7z" fill="#3b9add"/>' + face)
  },
  shapes: {
    circle: svg('<circle cx="60" cy="60" r="38" fill="#ff6b6b" stroke="#2f2a23" stroke-width="6"/>'),
    triangle: svg('<path d="M60 18 104 96H16z" fill="#4ecdc4" stroke="#2f2a23" stroke-width="6" stroke-linejoin="round"/>'),
    square: svg('<rect x="24" y="24" width="72" height="72" rx="14" fill="#ffd166" stroke="#2f2a23" stroke-width="6"/>'),
    star: svg('<path d="m60 14 13 29 32 4-24 21 7 31-28-16-28 16 7-31-24-21 32-4z" fill="#ff9f43" stroke="#2f2a23" stroke-width="6" stroke-linejoin="round"/>')
  },
  ui: {
    home: svg('<path d="M20 61 60 27l40 34" fill="none" stroke="#2f2a23" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 56v42h52V56" fill="#fff4d6" stroke="#2f2a23" stroke-width="8" stroke-linejoin="round"/>'),
    refresh: svg('<path d="M89 39c-12-16-37-19-53-5-17 15-17 41 0 56 15 13 38 12 52-3" fill="none" stroke="#2f2a23" stroke-width="9" stroke-linecap="round"/><path d="M88 18v24H64" fill="none" stroke="#2f2a23" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'),
    trash: svg('<path d="M34 42h52M47 42V30h26v12M42 42l5 52h26l5-52" fill="none" stroke="#2f2a23" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'),
    brush: svg('<path d="M72 24c12-8 25 5 17 17L57 77 36 56z" fill="#4ecdc4" stroke="#2f2a23" stroke-width="6" stroke-linejoin="round"/><path d="M39 70c-11 2-18 9-19 22 14 0 22-7 24-18z" fill="#ffcf5a" stroke="#2f2a23" stroke-width="6" stroke-linejoin="round"/>'),
    palette: svg('<path d="M60 20c28 0 46 18 46 40 0 18-12 29-28 29h-8c-8 0-10 11-22 11-18 0-34-16-34-38 0-24 19-42 46-42z" fill="#fff" stroke="#2f2a23" stroke-width="6"/><circle cx="42" cy="52" r="8" fill="#ff6b6b"/><circle cx="62" cy="43" r="8" fill="#4ecdc4"/><circle cx="82" cy="58" r="8" fill="#ffd166"/>')
  }
};
