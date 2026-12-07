/**
 * @format
 */
import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

test('renders the shared hello component through @skl/shared', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<App />);
  });
  const hello = renderer!.root.findByProps({ testID: 'hello.text' });
  expect(hello.props.children).toBe('Hello from @skl/shared (student, mock)');
});
