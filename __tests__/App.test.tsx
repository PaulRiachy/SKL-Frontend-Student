/**
 * @format
 */
import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

test('renders the shared theme gallery through @skl/shared', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<App />);
  });
  expect(renderer!.root.findAllByProps({ testID: 'themeGallery.root' }).length).toBeGreaterThan(0);
  expect(renderer!.root.findAllByProps({ testID: 'themeGallery.swatch.accent' }).length).toBeGreaterThan(0);
});
