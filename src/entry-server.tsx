import React from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { PAGES, PAGE_LIST, RoutePath, buildStructuredData } from './data/pages';

export { PAGES, PAGE_LIST, buildStructuredData };

export function renderPageHtml(path: RoutePath): string {
  return renderToString(
    <React.StrictMode>
      <App initialPath={path} />
    </React.StrictMode>
  );
}
