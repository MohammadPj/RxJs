# RxJS Learning Project - Quick Reference

## 🗂️ File Structure & Quick Access

### 📁 Source Files → Documentation

| Source File | Documentation | What It Demonstrates |
|-------------|---------------|---------------------|
| `src/utils/of.ts` | [of Operator](./observables/of-operator.md) | Static value emission |
| `src/utils/from.ts` | [from Operator](./observables/from-operator.md) | Array iteration |
| `src/utils/interval.ts` | [interval Operator](./observables/interval-operator.md) | Time-based emissions |
| `src/utils/rxjs.js` | [Transformation Operators](./operators/transformation-operators.md) | `map`, `filter`, `pluck` |
| `src/utils/debounceTime.ts` | [debounceTime Operator](./operators/debounceTime-operator.md) | Time-based filtering |
| `src/components/ArcRx.tsx` | [ArcRx Component](./react-components/arc-rx-component.md) | Custom Observable + React |
| `src/components/FromEvent.tsx` | [FromEvent Component](./react-components/from-event-component.md) | DOM Events + RxJS |

## 🎯 Learning Path (Recommended Order)

### 1. **Observable Creation** (Start Here)
- [of Operator](./observables/of-operator.md) - Learn static value emission
- [from Operator](./observables/from-operator.md) - Learn array iteration
- [interval Operator](./observables/interval-operator.md) - Learn time-based streams

### 2. **Data Transformation**
- [Transformation Operators](./operators/transformation-operators.md) - Learn `map`, `filter`, `pluck`
- [debounceTime Operator](./operators/debounceTime-operator.md) - Learn time-based filtering

### 3. **React Integration**
- [ArcRx Component](./react-components/arc-rx-component.md) - Learn custom observables with React
- [FromEvent Component](./react-components/from-event-component.md) - Learn DOM events with RxJS

## 🔍 Quick Lookup by Concept

### **Observable Creation**
- **Static Values**: `of()` → [of Operator](./observables/of-operator.md)
- **Arrays/Iterables**: `from()` → [from Operator](./observables/from-operator.md)
- **Time-based**: `interval()` → [interval Operator](./observables/interval-operator.md)

### **Data Transformation**
- **Property Extraction**: `pluck()` → [Transformation Operators](./operators/transformation-operators.md)
- **Conditional Filtering**: `filter()` → [Transformation Operators](./operators/transformation-operators.md)
- **Value Transformation**: `map()` → [Transformation Operators](./operators/transformation-operators.md)
- **Time Delays**: `debounceTime()` → [debounceTime Operator](./operators/debounceTime-operator.md)

### **React Integration**
- **Custom Observables**: Manual creation → [ArcRx Component](./react-components/arc-rx-component.md)
- **DOM Events**: `fromEvent()` → [FromEvent Component](./react-components/from-event-component.md)

## 🚀 Quick Start Commands

To run specific examples, uncomment the corresponding import in `src/App.tsx`:

```typescript
// import "./utils/of"        // Static values
// import "./utils/from"       // Array iteration  
// import "./utils/interval"   // Time-based streams
// import "./utils/rxjs"       // Transformation operators
// import ArcRx from "./components/ArcRx"        // Custom observable
// import FromEvent from "./components/FromEvent" // DOM events
```

## 💡 Key Takeaways

- **Observables**: Data streams that can emit values over time
- **Operators**: Functions that transform, filter, or combine observables
- **Subscriptions**: How you listen to observable emissions
- **React Integration**: Connecting observables to React state and lifecycle
- **Memory Management**: Always unsubscribe to prevent memory leaks

---

*Use this index to quickly find documentation for any file or concept you're working with.*
