import { text } from 'node:stream/consumers';

import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router';

import { MainRoutes } from './App';

export async function render(url: string): Promise<string> {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <MainRoutes />
      </StaticRouter>
    </StrictMode>,
  );

  return text(prelude);
}
