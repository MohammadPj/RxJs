# Filter Operator Documentation

## 📖 Overview

The `filter` operator is a filtering operator in RxJS that emits only those values from the source observable that satisfy a specified predicate function. It's one of the most commonly used operators for data filtering and conditional emission in reactive programming.

## 🎯 Purpose

- **Data Filtering**: Select only values that meet specific criteria
- **Conditional Emission**: Emit values based on custom logic
- **Data Validation**: Filter out invalid or unwanted data
- **Performance Optimization**: Reduce downstream processing by filtering early
- **Type Narrowing**: Help TypeScript understand data types better

## 🔧 Syntax

```typescript
filter<T>(predicate: (value: T, index: number) => boolean, thisArg?: any)
```

### Parameters

- `predicate: (value: T, index: number) => boolean` - A function that tests each value
- `thisArg?: any` - Optional context for the predicate function

### Predicate Function

The predicate function receives:
- `value: T` - The current value from the source observable
- `index: number` - The zero-based index of the current value

Returns `true` to emit the value, `false` to filter it out.

## 📝 Examples

### Example 1: Filtering Even Numbers

```typescript
import { from } from 'rxjs';
import { filter } from 'rxjs/operators';

const numbers$ = from([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

const evenNumbers$ = numbers$.pipe(
  filter(num => num % 2 === 0) // Only even numbers
);

evenNumbers$.subscribe({
  next: (value) => console.log('Even number:', value),
  complete: () => console.log('Filtering completed!')
});
// Output: 2, 4, 6, 8, 10, then "Filtering completed!"
```

### Example 2: Filtering Strings by Length

```typescript
import { of } from 'rxjs';
import { filter } from 'rxjs/operators';

const names$ = of('Ali', 'Mohammad', 'Fatemeh', 'Zahra', 'Hassan', 'Maryam', 'Ahmad');

const longNames$ = names$.pipe(
  filter(name => name.length > 4) // Only names longer than 4 characters
);

longNames$.subscribe({
  next: (name) => console.log('Long name:', name),
  complete: () => console.log('Name filtering completed!')
});
// Output: "Mohammad", "Fatemeh", "Hassan", "Maryam", then "Name filtering completed!"
```

### Example 3: Filtering Objects by Properties

```typescript
import { of } from 'rxjs';
import { filter } from 'rxjs/operators';

type Person = {
  name: string;
  age: number;
  city: string;
};

const people$ = of(
  { name: 'علی', age: 25, city: 'تهران' },
  { name: 'فاطمه', age: 30, city: 'اصفهان' },
  { name: 'محمد', age: 18, city: 'شیراز' },
  { name: 'زهرا', age: 35, city: 'تهران' },
  { name: 'حسن', age: 22, city: 'مشهد' }
);

const adultsFromTehran$ = people$.pipe(
  filter(person => person.age >= 18 && person.city === 'تهران')
);

adultsFromTehran$.subscribe({
  next: (person) => console.log('Adult from Tehran:', person),
  complete: () => console.log('Person filtering completed!')
});
// Output: { name: 'علی', age: 25, city: 'تهران' }, { name: 'زهرا', age: 35, city: 'تهران' }
```

### Example 4: Filtering with Index

```typescript
import { from } from 'rxjs';
import { filter } from 'rxjs/operators';

const items$ = from(['الف', 'ب', 'ج', 'د', 'ه', 'و', 'ز']);

const oddIndexItems$ = items$.pipe(
  filter((item, index) => index % 2 === 1) // Only items at odd indices
);

oddIndexItems$.subscribe({
  next: (item) => console.log('Odd index item:', item),
  complete: () => console.log('Index filtering completed!')
});
// Output: "ب", "د", "و", then "Index filtering completed!"
```

### Example 5: Filtering Valid Values

```typescript
import { of } from 'rxjs';
import { filter } from 'rxjs/operators';

const mixedData$ = of(1, null, 2, undefined, 3, '', 4, 0, 5);

const validNumbers$ = mixedData$.pipe(
  filter(value => value !== null && value !== undefined && value !== '')
);

validNumbers$.subscribe({
  next: (value) => console.log('Valid value:', value),
  complete: () => console.log('Validation completed!')
});
// Output: 1, 2, 3, 4, 0, 5, then "Validation completed!"
```

### Example 6: Complex Filtering with Custom Function

```typescript
import { range } from 'rxjs';
import { filter } from 'rxjs/operators';

function isPrime(num: number): boolean {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

const rangeNumbers$ = range(1, 20);

const primeNumbers$ = rangeNumbers$.pipe(
  filter(isPrime) // Only prime numbers
);

primeNumbers$.subscribe({
  next: (value) => console.log('Prime number:', value),
  complete: () => console.log('Prime filtering completed!')
});
// Output: 2, 3, 5, 7, 11, 13, 17, 19, then "Prime filtering completed!"
```

## 🔄 Behavior

1. **Emission**: Emits only values that satisfy the predicate function
2. **Index Tracking**: The index parameter starts at 0 and increments for each source emission
3. **Completion**: Completes when the source observable completes
4. **Error Handling**: If the source emits an error, it's passed through unchanged
5. **Predicate Execution**: The predicate function is called for every value from the source

## ⚠️ Important Notes

- **Predicate Function**: Must return a boolean value (truthy/falsy values are coerced to boolean)
- **Performance**: The predicate function is called for every emitted value
- **Memory**: Filtered values are not stored, only passed through if they match
- **Type Safety**: TypeScript can narrow types based on the predicate function

## 🎯 Use Cases

1. **Data Validation**: Filter out invalid or malformed data
2. **Search Results**: Filter search results based on criteria
3. **User Input**: Filter user input based on validation rules
4. **API Responses**: Filter API responses based on status or content
5. **Event Handling**: Filter events based on type or properties
6. **Data Processing**: Pre-process data by filtering unwanted items
7. **Type Narrowing**: Help TypeScript understand data types

## 🔗 Related Operators

- **`map`**: Transform values before or after filtering
- **`takeWhile`**: Take values while a condition is true
- **`skipWhile`**: Skip values while a condition is true
- **`distinct`**: Remove duplicate values
- **`distinctUntilChanged`**: Remove consecutive duplicate values
- **`debounceTime`**: Filter based on time intervals
- **`throttleTime`**: Limit emission frequency

## 📁 Related Files

- `src/utils/filter.ts` - Implementation examples
- `src/components/` - React components using filter operator

## 🚀 Best Practices

1. **Early Filtering**: Filter data as early as possible in the pipeline
2. **Pure Functions**: Keep predicate functions pure and side-effect free
3. **Type Safety**: Use TypeScript to ensure type safety in predicates
4. **Performance**: Consider the cost of predicate functions for high-frequency streams
5. **Readability**: Write clear, descriptive predicate functions

## 💡 Tips

- Use `filter` with `map` to transform and filter data in one pipeline
- Combine multiple `filter` operators for complex filtering logic
- Use TypeScript's type narrowing with filter predicates
- Consider using `distinct` or `distinctUntilChanged` for removing duplicates
- Test predicate functions thoroughly, especially edge cases

## 🔍 Advanced Examples

### Chaining Multiple Filters

```typescript
import { from } from 'rxjs';
import { filter, map } from 'rxjs/operators';

const data$ = from([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

const processedData$ = data$.pipe(
  filter(num => num > 2), // Only numbers greater than 2
  filter(num => num % 2 === 0), // Only even numbers
  map(num => num * 2) // Double the remaining numbers
);

processedData$.subscribe(console.log);
// Output: 8, 12, 16, 20
```

### Type Narrowing with Filter

```typescript
import { of } from 'rxjs';
import { filter } from 'rxjs/operators';

type StringOrNumber = string | number;

const mixedData$ = of<StringOrNumber>('hello', 42, 'world', 100, 'rxjs');

const stringsOnly$ = mixedData$.pipe(
  filter((value): value is string => typeof value === 'string')
);

stringsOnly$.subscribe(console.log);
// Output: "hello", "world", "rxjs"
// TypeScript now knows these are strings, not StringOrNumber
```
