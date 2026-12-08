// Line icons for categories and individual lessons. Static SVG markup only (no user content).
const CATEGORY_PATHS = {
  maintenance: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z"/>',
  insurance: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/>',
  finance: '<path d="M4 7h16v12H4z"/><path d="M4 11h16"/><circle cx="16" cy="15" r="1.2"/>',
  electric: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
};

// Lessons use their category icon. Add per-lesson entries here if needed.
const LESSON_PATHS = {};

function buildIcon(paths) {
  const wrap = document.createElement('span');
  wrap.className = 'cat-icon';
  wrap.setAttribute('aria-hidden', 'true');
  const svg = `<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
  const template = document.createElement('template');
  template.innerHTML = svg;
  wrap.append(template.content);
  return wrap;
}

export function categoryIcon(cat) {
  return buildIcon(CATEGORY_PATHS[cat] ?? CATEGORY_PATHS.insurance);
}

export function lessonIcon(lesson) {
  const paths = LESSON_PATHS[lesson?.id];
  return paths ? buildIcon(paths) : categoryIcon(lesson?.category);
}
