# interval() Operator Documentation

**File**: `src/utils/interval.ts`

## 📖 Overview

The `interval()` operator creates an observable that emits sequential numbers at specified time intervals. It's perfect for creating time-based data streams and periodic updates.

## 🎯 What This File Demonstrates

This file shows how to:
- Create time-based observables using `interval()`
- Handle nested subscriptions (outer and inner observables)
- Process data with time delays
- Use conditional logic within subscriptions

## 📝 Code Explanation

```typescript
const orderList = ["order1", "order2", "order3", "order4", "order5"]
const orders$ = from(orderList)

orders$.subscribe(data => {
  const seqNum$ = interval(2000)  // Emits every 2 seconds
  
  seqNum$.subscribe(num => {
    if(num < 5) {
      console.log('num', num);
      console.log('data', data)
    }
  })
})
```

**Key Points:**
- `interval(2000)` emits numbers starting from 0 every 2 seconds
- Nested subscription pattern (outer `from()`, inner `interval()`)
- Conditional emission based on counter value

## 🔍 Expected Output

```
num 0
data order1
num 1
data order1
num 2
data order1
num 3
data order1
num 4
data order1
num 0
data order2
num 1
data order2
... (continues for each order)
```

## 💡 Learning Notes

### When to Use `interval()`
- ✅ Creating periodic updates (timers, counters)
- ✅ Simulating real-time data streams
- ✅ Implementing polling mechanisms
- ✅ Creating animations with time-based values

### Important Behavior
- **Asynchronous**: Emits values over time, not immediately
- **Infinite Stream**: Continues emitting until unsubscribed
- **Sequential Numbers**: Starts from 0 and increments by 1
- **Hot Observable**: Time starts when subscribed

## 🚀 Try These Variations

1. **Different Intervals**: `interval(1000)` - every 1 second
2. **With Take**: `interval(1000).pipe(take(5))` - emit only 5 values
3. **With Map**: `interval(1000).pipe(map(x => x * 2))` - transform values

## ⚠️ Common Pitfalls

- **Memory Leaks**: Always unsubscribe from `interval()` observables
- **Nested Subscriptions**: Can lead to subscription leaks
- **Infinite Streams**: Remember that `interval()` never completes naturally

## 🔗 Related Concepts

- **Time-based Observables**: Creating observables that emit over time
- **Subscription Management**: Properly handling multiple subscriptions
- **Hot vs Cold Observables**: Understanding when observables start emitting
