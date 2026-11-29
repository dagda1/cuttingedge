import '@cutting/component-library/styles.css';
import '@cutting/react-hook-form-components/styles.css';
import './global.css';
import './rehype.css';
import './styles.css';
import 'katex/dist/katex.min.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/inter-tight/300.css';
import '@fontsource/inter-tight/400.css';
import '@fontsource/inter-tight/500.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';

import { assert } from '@cutting/assert';
import { createRoot, hydrateRoot } from 'react-dom/client';

import { App } from './App';

const container = document.getElementById('root');

assert(!!container, 'no container at #root');

if (import.meta.hot || !container?.innerText) {
  const root = createRoot(container);
  root.render(<App />);
} else {
  hydrateRoot(container, <App />);
}
