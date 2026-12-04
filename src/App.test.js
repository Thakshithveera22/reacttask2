import { render, fireEvent } from '@testing-library/react';
import App from './App';
import { evaluate } from './components/evaluate';

test('respects precedence and rejects invalid input', () => {
  expect(evaluate('2+3*4')).toBe(14);
  expect(evaluate('0.1+0.2')).toBe(0.3);
  expect(evaluate('8/-2')).toBe(-4);
  for (const bad of ['1/0', '2+', 'alert(1)', '1.2.3']) expect(() => evaluate(bad)).toThrow();
});

test('keys build and calculate an expression', () => {
  const { container } = render(<App />);
  const press = (id) => fireEvent.click(container.querySelector(`[id="${id}"]`));
  ['7', '*', '6', 'calc'].forEach(press);
  expect(container.querySelector('.exp h2').textContent).toBe('42');
});
