# RxJS Learning Documentation

Welcome to the RxJS Learning Documentation! This folder contains comprehensive documentation for all the RxJS examples and exercises in this project.

## 📚 Table of Contents

### Core Concepts
- [Observable Creation](./observables/README.md) - Different ways to create observables
- [Operators](./operators/README.md) - Transformation and filtering operators
- [React Integration](./react-components/README.md) - Using RxJS with React

### File Structure
```
docs/
├── README.md (this file)
├── observables/
│   ├── README.md
│   ├── of-operator.md
│   ├── from-operator.md
│   └── interval-operator.md
├── operators/
│   ├── README.md
│   ├── debounceTime-operator.md
│   └── transformation-operators.md
└── react-components/
    ├── README.md
    ├── arc-rx-component.md
    └── from-event-component.md
```

## 🚀 Quick Start

1. **Observables**: Start with understanding how to create observables using `of`, `from`, and `interval`
2. **Operators**: Learn how to transform and filter data streams
3. **React Integration**: See how RxJS works with React components

## 📖 Learning Path

1. **Basic Observable Creation** (`src/utils/of.ts`, `src/utils/from.ts`)
2. **Time-based Observables** (`src/utils/interval.ts`)
3. **Operator Usage** (`src/utils/rxjs.js`)
4. **React Components** (`src/components/ArcRx.tsx`, `src/components/FromEvent.tsx`)

## 🎯 Key Concepts Covered

- **Observable Creation**: `of()`, `from()`, `interval()`
- **Operators**: `map()`, `filter()`, `pluck()`, `debounceTime()`
- **Error Handling**: Try-catch blocks and error observers
- **React Integration**: Using RxJS with React hooks and refs
- **Subscription Management**: Proper subscription and cleanup

## 💡 Tips for Learning

- Each file demonstrates specific RxJS concepts
- Comments in the code explain the functionality
- Try modifying the examples to experiment with different scenarios
- Use browser console to see the output of each example

---

*This documentation is designed to help you quickly understand what each file does and how it demonstrates RxJS concepts.*
