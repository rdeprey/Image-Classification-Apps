import React from 'react';
import ReactDOM from 'react-dom';
import { afterEach, expect, it, vi } from 'vitest';
import App from './App';

// Leave WebGL and model loading to browser smoke tests, not jsdom.
vi.mock('./ModelTrainer', () => ({
  newModel: vi.fn(),
  predictWithNewModel: vi.fn(),
}));

const root = document.createElement('div');

afterEach(() => {
  ReactDOM.unmountComponentAtNode(root);
  delete navigator.mediaDevices;
});

it('shows the fallback when MediaDevices is unavailable', () => {
  ReactDOM.render(<App />, root);

  expect(root.querySelector('h1').textContent).toBe('Image Classifier');
  expect(root.textContent).toContain("Your browser doesn't support the MediaDevices API");
  expect(root.querySelector('button')).toBeNull();
});

it('offers a camera action without requesting permission on mount', () => {
  const getUserMedia = vi.fn();
  Object.defineProperty(navigator, 'mediaDevices', {
    configurable: true,
    value: { getUserMedia },
  });

  ReactDOM.render(<App />, root);

  expect(root.querySelector('button').textContent).toContain('Take a Photo');
  expect(getUserMedia).not.toHaveBeenCalled();
});
