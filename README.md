# Calculator

A calculator with expression history. Expressions are parsed by a small evaluator instead of `eval`.

Bachelor's coursework project built with React 18 and Create React App.

## Run
```bash
npm ci
npm start        # http://localhost:3000
```

## Test and build
```bash
CI=true npm test -- --watchAll=false
npm run build    # static files in build/
```
No environment variables are required. The build folder can be served by any static host.
