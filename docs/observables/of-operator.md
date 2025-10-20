# of() Operator Documentation

**File**: `src/utils/of.ts`

## 📖 Overview

The `of()` operator creates an observable that emits the arguments you provide to it, then completes. It's perfect for creating observables from static values.

## 🎯 What This File Demonstrates

This file shows how to:
- Create an observable from a static array using `of()`
- Subscribe to the observable and handle emitted values
- Understand synchronous emission behavior

## 📝 Code Explanation

```typescript
const studentList = ['Mark', 'Ram', 'Sita', 'Lisa']
const students$: Observable<string[]> = of(studentList)
```

**Key Points:**
- `of()` takes the entire array as a single value and emits it once
- The observable emits immediately when subscribed (synchronous)
- The observable completes after emitting the value

## 🔍 Expected Output

```
data ['Mark', 'Ram', 'Sita', 'Lisa']
```

## 💡 Learning Notes

### When to Use `of()`
- ✅ When you have static data to emit
- ✅ For testing and demonstration purposes
- ✅ When you need to wrap a single value in an observable

### Important Behavior
- **Synchronous**: Emits immediately when subscribed
- **Single Emission**: Emits the value once, then completes
- **Type Safety**: Works well with TypeScript for type checking

## 🚀 Try These Variations

1. **Multiple Values**: `of('A', 'B', 'C')` - emits each value separately
2. **Mixed Types**: `of(1, 'hello', true)` - emits different data types
3. **Empty Observable**: `of()` - emits nothing and completes immediately

## 🔗 Related Concepts

- **Cold Observable**: Starts emitting when subscribed
- **Synchronous Emission**: Values are emitted immediately
- **Completion**: Observable automatically completes after emitting all values
