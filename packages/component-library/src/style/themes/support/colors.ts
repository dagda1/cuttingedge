export const light = {
  ground: '#e3e3e1',
  ink: '#161616',
  grey: '#646461',
  line: '#c9c9c5',
  pass: '#09703a',
};

const dark = {
  ground: '#111110',
  ink: '#f5f5f3',
  grey: '#8d8d89',
  line: '#2b2b2b',
  pass: '#0f9a52',
};

export const fixed = {
  black: '#000',
  white: '#f5f5f3',
  tick: '#2fd47e',
  flag: '#ff5a1f',
  rule: '#2b2b2b',
  muted: '#a9a9a5',
  faint: '#8d8d89',
  panel: '#121211',
};

const foreground = (scheme: typeof light) => ({
  secondary: scheme.grey,
  link: scheme.ink,
  linkVisited: scheme.grey,
  neutral: scheme.ink,
  h1: scheme.ink,
  h2: scheme.ink,
  h3: scheme.ink,
  h4: scheme.ink,
  pass: scheme.pass,
});

const scheme = (colours: typeof light) => ({
  foreground: foreground(colours),
  background: colours.ground,
  border: colours.line,
});

export const lightScheme = scheme(light);

export const darkScheme = scheme(dark);
