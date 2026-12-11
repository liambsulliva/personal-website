import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import App from './App';

beforeEach(() => {
  vi.stubGlobal('fetch', async (url) => ({
    json: async () => {
      if (url.includes('wordpress')) return { posts: [] };
      if (url.includes('flickr')) return { stat: 'ok', photos: { pages: 0, photo: [] } };
      return [];
    },
  }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test.each([
  ['/', 'Education'],
  ['/blog', 'Blog'],
  ['/photography', 'My Portfolio'],
  ['/projects', 'Projects'],
  ['/contact', 'Contact Me'],
])('%s shows its heading', async (path, name) => {
  window.history.pushState({}, '', path);
  render(<App />);
  expect(await screen.findByRole('heading', { name })).toBeTruthy();
});

test('/resume shows the PDF', async () => {
  window.history.pushState({}, '', '/resume');
  render(<App />);
  expect((await screen.findByTitle('Resumé')).getAttribute('src')).toBe('/Resume.pdf');
});
