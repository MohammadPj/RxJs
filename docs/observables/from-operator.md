# from() Operator Documentation

**File**: `src/utils/from.ts`

## 📖 Overview

The `from()` operator creates an observable from an array, promise, or iterable. It emits each item individually, unlike `of()` which emits the entire collection as one value.

## 🎯 What This File Demonstrates

This file shows how to:
- Create an observable from an array using `from()`
- Emit each array element as a separate value
- Subscribe to individual emissions

## 📝 Code Explanation

```typescript
const orders = ["Fashion", "Electric", "Mobile", "House"];
const orders$: Observable<string> = from(orders)
```

**Key Points:**
- `from()` takes each array element and emits it separately
- The observable emits each value in sequence
- The observable completes after emitting all values

## 🔍 Expected Output

```
data Fashion
data Electric
data Mobile
data House
```

## 💡 Learning Notes

### When to Use `from()`
- ✅ When you want to emit each array element separately
- ✅ Converting arrays to observables for processing
- ✅ Working with iterables (arrays, strings, etc.)

### Important Behavior
- **Sequential Emission**: Emits values one by one
- **Synchronous**: Emits immediately when subscribed
- **Individual Values**: Each array element becomes a separate emission

## 🚀 Try These Variations

1. **String Iteration**: `from('Hello')` - emits each character separately
2. **Promise**: `from(fetch('/api/data'))` - converts promise to observable
3. **Generator**: `from(generatorFunction())` - works with generator functions

## 🔗 Related Concepts

- **Iterable Conversion**: Converting arrays/iterables to observables
- **Sequential Processing**: Processing items one at a time
- **Cold Observable**: Starts emitting when subscribed

## ⚖️ `of()` vs `from()` Comparison

| Operator | Input | Output | Use Case |
|----------|-------|--------|----------|
| `of()` | `['a', 'b']` | Emits: `['a', 'b']` | Single value emission |
| `from()` | `['a', 'b']` | Emits: `'a'`, then `'b'` | Multiple value emission |
