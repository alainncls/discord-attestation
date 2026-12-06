export { renderStructuredData, renderSitemap } from './landingMetadata';
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { AppBootstrap } from './AppBootstrap';

export const render = () =>
  renderToString(
    <StrictMode>
      <AppBootstrap />
    </StrictMode>,
  );
