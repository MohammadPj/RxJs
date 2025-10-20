# debounceTime() Operator Documentation

**File**: `src/utils/debounceTime.ts`

## 📖 Overview

The `debounceTime()` operator delays the emission of values from the source observable until a specified time period has passed without any new emissions. It's commonly used for search inputs, API calls, and user interactions.

## 🎯 What This File Demonstrates

This file is currently empty but is intended to demonstrate:
- How to delay emissions using `debounceTime()`
- Preventing excessive API calls or computations
- Optimizing user input handling

## 📝 Expected Implementation

```typescript
import { fromEvent, debounceTime } from 'rxjs';

// Example: Debounce search input
const searchInput = document.getElementById('search');
const search$ = fromEvent(searchInput, 'input').pipe(
  debounceTime(300) // Wait 300ms after user stops typing
);

search$.subscribe(value => {
  console.log('Searching for:', value);
  // Perform search API call
});
```

## 💡 Learning Notes

### When to Use `debounceTime()`
- ✅ Search input fields (prevent API calls on every keystroke)
- ✅ Button click handlers (prevent double-clicks)
- ✅ Window resize events (prevent excessive calculations)
- ✅ Any scenario where you want to "wait and see" before acting

### Important Behavior
- **Delays Emission**: Waits for silence before emitting
- **Cancels Previous**: New emissions cancel previous delayed emissions
- **Time-based**: Uses milliseconds as the delay period
- **Memory Efficient**: Automatically manages timers

## 🚀 Common Use Cases

1. **Search Input**: Wait for user to stop typing before searching
2. **API Calls**: Prevent excessive requests during rapid user input
3. **Form Validation**: Delay validation until user finishes typing
4. **Auto-save**: Save data after user stops making changes

## ⚠️ Important Considerations

- **Memory Management**: `debounceTime()` manages its own timers
- **Subscription Cleanup**: Always unsubscribe to prevent memory leaks
- **Timing**: Choose appropriate delay times based on use case

## 🔗 Related Concepts

- **Throttling**: Similar to `throttleTime()` but different behavior
- **Time-based Filtering**: Controlling when values are emitted
- **Performance Optimization**: Reducing unnecessary operations

## 📊 `debounceTime()` vs `throttleTime()`

| Operator | Behavior | Use Case |
|----------|----------|----------|
| `debounceTime()` | Waits for silence, then emits | Search inputs, auto-save |
| `throttleTime()` | Emits first, then ignores for duration | Scroll events, button clicks |
