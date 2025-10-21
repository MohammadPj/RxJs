# TakeWhile Operator Documentation

## 📖 Overview

The `takeWhile` operator is a filtering operator in RxJS that emits values from the source observable as long as a specified condition is true. Once the condition becomes false, the observable completes. It's particularly useful for taking values based on dynamic conditions rather than a fixed count.

## 🎯 Purpose

- **Conditional Filtering**: Take values while a condition remains true
- **Dynamic Stopping**: Stop emission based on runtime conditions
- **Data Validation**: Take data until it no longer meets certain criteria
- **Resource Management**: Stop infinite streams when conditions change

## 🔧 Syntax

```typescript
takeWhile(predicate: (value: T, index: number) => boolean, inclusive?: boolean)
```

### Parameters

- `predicate: (value: T, index: number) => boolean` - Function that evaluates each value and returns true to continue emitting
- `inclusive?: boolean` - Optional. If true, includes the value that caused the condition to become false (default: false)

## 📝 Examples

### Example 1: Basic Usage with Interval

```typescript
import { interval, takeWhile } from 'rxjs';

const numbers$ = interval(1000); // Emits every second

const numbersUnderFive$ = numbers$.pipe(
  takeWhile(value => value < 5) // Take while value is less than 5
);

numbersUnderFive$.subscribe({
  next: (value) => console.log('Number less than 5:', value),
  complete: () => console.log('All numbers less than 5 printed!')
});
// Output: 0, 1, 2, 3, 4, then "All numbers less than 5 printed!"
```

### Example 2: Array Filtering with Condition

```typescript
import { from, takeWhile } from 'rxjs';

const numbersArray$ = from([1, 3, 5, 7, 9, 2, 4, 6, 8]);

const oddNumbers$ = numbersArray$.pipe(
  takeWhile(value => value % 2 !== 0) // Take while number is odd
);

oddNumbers$.subscribe({
  next: (value) => console.log('Odd number:', value),
  complete: () => console.log('First even number found!')
});
// Output: 1, 3, 5, 7, 9, then "First even number found!"
```

### Example 3: String Length Filtering

```typescript
import { of, takeWhile } from 'rxjs';

const words$ = of('Hello', 'World', 'Programming', 'JavaScript', 'React');

const shortWords$ = words$.pipe(
  takeWhile(word => word.length <= 6) // Take while word length <= 6
);

shortWords$.subscribe({
  next: (word) => console.log('Short word:', word),
  complete: () => console.log('Short words completed!')
});
// Output: "Hello", "World", then "Short words completed!"
```

### Example 4: Object Property Filtering

```typescript
import { from, takeWhile } from 'rxjs';

interface Person {
  name: string;
  age: number;
}

const people$ = from([
  { name: 'Ali', age: 25 },
  { name: 'Fatima', age: 30 },
  { name: 'Mohammad', age: 22 },
  { name: 'Zahra', age: 35 },
  { name: 'Hassan', age: 28 }
]);

const youngPeople$ = people$.pipe(
  takeWhile(person => person.age < 30) // Take while age < 30
);

youngPeople$.subscribe({
  next: (person) => console.log('Young person:', person.name, '- Age:', person.age),
  complete: () => console.log('Young people list completed!')
});
// Output: Ali (25), Mohammad (22), then "Young people list completed!"
```

### Example 5: Complex Condition with Timer

```typescript
import { timer, takeWhile } from 'rxjs';

const timer$ = timer(0, 200); // Emits every 200ms

const limitedTimer$ = timer$.pipe(
  takeWhile(value => value < 10 && value % 2 === 0) // Even numbers less than 10
);

limitedTimer$.subscribe({
  next: (value) => console.log('Even number:', value),
  complete: () => console.log('Timer completed!')
});
// Output: 0, 2, 4, 6, 8, then "Timer completed!"
```

### Example 6: Inclusive Mode

```typescript
import { from, takeWhile } from 'rxjs';

const scores$ = from([85, 92, 78, 95, 88, 76, 90]);

const highScores$ = scores$.pipe(
  takeWhile(score => score >= 80, true) // Include the first score < 80
);

highScores$.subscribe({
  next: (score) => console.log('High score:', score),
  complete: () => console.log('High scores completed!')
});
// Output: 85, 92, 78, then "High scores completed!" (includes 78)
```

## 🔄 Behavior

1. **Emission**: Emits values from the source observable while the condition is true
2. **Condition Check**: Evaluates the predicate function for each emitted value
3. **Completion**: Completes when the condition becomes false
4. **Inclusive Mode**: When `inclusive` is true, includes the value that caused the condition to fail
5. **Error Handling**: If the source emits an error, it's passed through to the subscriber

## ⚠️ Important Notes

- **Predicate Function**: The predicate receives both the value and its index as parameters
- **Inclusive Parameter**: By default, the value that fails the condition is not included
- **Source Completion**: If the source completes before the condition fails, `takeWhile` completes with all emitted values
- **Memory Efficiency**: Automatically unsubscribes when the condition fails

## 🎯 Use Cases

1. **Data Validation**: Take data until it no longer meets validation criteria
2. **Conditional Processing**: Process data while certain conditions are met
3. **Stream Control**: Stop infinite streams based on dynamic conditions
4. **Data Sampling**: Take data until a specific pattern is encountered
5. **Resource Management**: Stop data processing when resources are exhausted

## 🔗 Related Operators

- **`take`**: Take a specific number of values
- **`takeUntil`**: Take values until another observable emits
- **`filter`**: Filter values based on a condition (continues throughout the stream)
- **`skipWhile`**: Skip values while a condition is true
- **`first`**: Take only the first value that meets a condition

## 📁 Related Files

- `src/utils/takeWhile.ts` - Implementation examples
- `src/components/` - React components using takeWhile operator

## 🚀 Best Practices

1. **Clear Conditions**: Write clear, readable predicate functions
2. **Use with Finite Streams**: Consider using `takeWhile` with potentially infinite streams
3. **Combine with Other Operators**: Chain with `map`, `filter`, or other operators for complex processing
4. **Error Handling**: Always handle potential errors in your subscription
5. **Inclusive Mode**: Use inclusive mode when you need the failing value

## 💡 Tips

- Use `takeWhile` when you need conditional stopping based on data content
- Combine with `map` to transform values before checking the condition
- Use `inclusive: true` when you need the value that caused the condition to fail
- Consider using `filter` if you want to continue processing after the condition fails
- Test your predicate functions thoroughly with edge cases

## 🔍 Common Patterns

### Pattern 1: Taking Until Specific Value
```typescript
data$.pipe(
  takeWhile(value => value !== 'stop')
)
```

### Pattern 2: Taking While Valid
```typescript
apiData$.pipe(
  takeWhile(response => response.status === 'success')
)
```

### Pattern 3: Taking Until Threshold
```typescript
sensorData$.pipe(
  takeWhile(reading => reading.temperature < 100)
)
```
