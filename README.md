# RxJS Learning Project

This project demonstrates various RxJS operators and concepts through practical examples and interactive React components.

## 🎯 Project Overview

This is a comprehensive learning resource for RxJS (Reactive Extensions for JavaScript) that includes:

- **Interactive Examples**: Live demonstrations of RxJS operators
- **React Components**: UI components showcasing operator behavior
- **Documentation**: Detailed explanations and use cases
- **Real-world Scenarios**: Practical examples for common use cases

## 📚 Covered Operators

### Creation Operators
- `of()` - Create observable from values
- `from()` - Create observable from array/iterable
- `interval()` - Create interval-based observable

### Transformation Operators
- `map()` - Transform emitted values
- `filter()` - Filter values based on condition
- `distinct()` - Remove duplicate values

### Utility Operators
- `take()` - Take first N values
- `takeWhile()` - Take values while condition is true
- `takeLast()` - Take last N values
- `publish()` - Convert cold to hot observable
- `share()` - Share observable execution
- `shareReplay()` - Share with replay capability

### Time-based Operators
- `debounceTime()` - Debounce values by time

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Explore Examples**
   - Open the browser to see interactive examples
   - Check the `src/components/` folder for React components
   - Review `src/utils/` for operator implementations
   - Read `docs/` for detailed documentation

## 📁 Project Structure

```
src/
├── components/          # React components demonstrating operators
│   ├── ArcRx.tsx
│   ├── DebounceTime.tsx
│   ├── FromEvent.tsx
│   └── PublishComponent.tsx
├── utils/              # Operator implementations and examples
│   ├── distinct.ts
│   ├── filter.ts
│   ├── from.ts
│   ├── interval.ts
│   ├── of.ts
│   ├── publish.ts
│   ├── take.ts
│   ├── takeLast.ts
│   └── takeWhile.ts
└── App.tsx

docs/                   # Documentation
├── operators/          # Operator-specific documentation
├── observables/        # Observable creation documentation
└── react-components/   # Component documentation
```

## 🎮 Interactive Examples

The project includes several interactive React components:

- **PublishComponent**: Demonstrates `publish()`, `share()`, and `shareReplay()`
- **DebounceTime**: Shows time-based filtering
- **FromEvent**: Event-based observable creation
- **ArcRx**: Various operator combinations

## 📖 Learning Path

1. **Start with Creation Operators** (`of`, `from`, `interval`)
2. **Learn Transformation Operators** (`map`, `filter`)
3. **Explore Utility Operators** (`take`, `distinct`)
4. **Understand Hot vs Cold Observables** (`publish`, `share`)
5. **Practice with Real-world Examples**

## 🔧 Development

This project uses:
- **React 18** with TypeScript
- **Vite** for fast development
- **RxJS 7** for reactive programming
- **ESLint** for code quality

## 📝 Documentation

Each operator includes:
- Basic usage examples
- Advanced scenarios
- Real-world use cases
- Performance considerations
- Best practices

## 🤝 Contributing

Feel free to add more examples or improve existing ones. The goal is to create a comprehensive learning resource for RxJS.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
