// Evaluates + - * / with normal precedence and unary minus, without eval().
export function evaluate(expression) {
  const tokens = expression.match(/\d+\.?\d*|\.\d+|[-+*/]|\S/g) || [];
  let position = 0;
  const fail = () => { throw new Error('Invalid expression'); };
  const factor = () => {
    const token = tokens[position++];
    if (token === '-') return -factor();
    if (token === '+') return factor();
    if (!/^(\d+\.?\d*|\.\d+)$/.test(token || '')) fail();
    return Number(token);
  };
  const term = () => {
    let value = factor();
    while (tokens[position] === '*' || tokens[position] === '/') {
      value = tokens[position++] === '*' ? value * factor() : value / factor();
    }
    return value;
  };
  let result = term();
  while (tokens[position] === '+' || tokens[position] === '-') {
    result = tokens[position++] === '+' ? result + term() : result - term();
  }
  if (position !== tokens.length || !Number.isFinite(result)) fail();
  return Number(result.toPrecision(12));
}
