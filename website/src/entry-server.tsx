import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export function render(route: string): string {
  return renderToString(
    <React.StrictMode>
      <App initialRoute={route} />
    </React.StrictMode>
  );
}
