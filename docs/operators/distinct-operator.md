# Distinct Operator Documentation

## 📖 Overview

The `distinct` operator is a filtering operator in RxJS that emits only unique values from the source observable. It removes duplicate values by keeping track of previously emitted values and only emitting new ones. This operator is essential for data deduplication and ensuring unique values in reactive streams.

## 🎯 Purpose

- **Data Deduplication**: Remove duplicate values from streams
- **Unique Value Filtering**: Ensure only unique values are processed downstream
- **Memory Optimization**: Prevent processing of duplicate data
- **API Call Optimization**: Avoid duplicate API calls with same parameters
- **State Management**: Maintain unique state values in applications

## 🔧 Syntax

```typescript
distinct<T, K>(keySelector?: (value: T) => K, flushes?: Observable<any>)
```

### Parameters

- `keySelector?: (value: T) => K` - Optional function to select the key for comparison
- `flushes?: Observable<any>` - Optional observable to clear the internal set of keys

### Key Selector Function

The keySelector function receives:
- `value: T` - The current value from the source observable

Returns the key to use for uniqueness comparison. If not provided, the value itself is used as the key.

## 📝 Examples

### Example 1: Basic Distinct with Numbers

```typescript
import { of } from 'rxjs';
import { distinct } from 'rxjs/operators';

const numbers$ = of(1, 2, 2, 3, 3, 3, 4, 5, 5, 1);

numbers$
  .pipe(distinct())
  .subscribe({
    next: value => console.log('Distinct number:', value),
    complete: () => console.log('Completed!')
  });
// Output: 1, 2, 3, 4, 5, then "Completed!"
```

### Example 2: Distinct with Objects Using Key Selector

```typescript
import { from } from 'rxjs';
import { distinct } from 'rxjs/operators';

const users$ = from([
  { id: 1, name: 'علی' },
  { id: 2, name: 'فاطمه' },
  { id: 1, name: 'علی' }, // duplicate ID
  { id: 3, name: 'محمد' },
  { id: 2, name: 'فاطمه' }, // duplicate ID
  { id: 4, name: 'زهرا' }
]);

users$
  .pipe(distinct(user => user.id))
  .subscribe({
    next: user => console.log('Unique user:', user),
    complete: () => console.log('Users completed!')
  });
// Output: { id: 1, name: 'علی' }, { id: 2, name: 'فاطمه' }, { id: 3, name: 'محمد' }, { id: 4, name: 'زهرا' }
```

### Example 3: Distinct with String Values

```typescript
import { of } from 'rxjs';
import { distinct } from 'rxjs/operators';

const words$ = of('سلام', 'دنیا', 'سلام', 'RxJS', 'دنیا', 'برنامه‌نویسی', 'سلام');

words$
  .pipe(distinct())
  .subscribe({
    next: word => console.log('Unique word:', word),
    complete: () => console.log('Words completed!')
  });
// Output: "سلام", "دنیا", "RxJS", "برنامه‌نویسی", then "Words completed!"
```

### Example 4: Distinct with Complex Objects

```typescript
import { from } from 'rxjs';
import { distinct } from 'rxjs/operators';

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
};

const products$ = from([
  { id: 1, name: 'لپ‌تاپ', category: 'الکترونیک', price: 1000 },
  { id: 2, name: 'موبایل', category: 'الکترونیک', price: 500 },
  { id: 1, name: 'لپ‌تاپ', category: 'الکترونیک', price: 1200 }, // different price, same ID
  { id: 3, name: 'کتاب', category: 'آموزشی', price: 50 },
  { id: 2, name: 'موبایل', category: 'الکترونیک', price: 500 } // same ID
]);

products$
  .pipe(distinct(product => product.id))
  .subscribe({
    next: product => console.log('Unique product:', product),
    complete: () => console.log('Products completed!')
  });
// Output: First occurrence of each product by ID
```

### Example 5: Preventing Duplicate API Calls

```typescript
import { from } from 'rxjs';
import { distinct, switchMap } from 'rxjs/operators';

const searchTerms$ = from(['react', 'react', 'angular', 'vue', 'vue', 'react', 'svelte']);

searchTerms$
  .pipe(
    distinct(), // Remove duplicate search terms
    switchMap(term => {
      console.log(`Searching for: ${term}`);
      // In real app, this would trigger API call
      return of(`Results for: ${term}`);
    })
  )
  .subscribe({
    next: result => console.log(result),
    complete: () => console.log('Search completed!')
  });
// Output: Only unique search terms trigger API calls
```

### Example 6: Distinct with Custom Key Selection

```typescript
import { from } from 'rxjs';
import { distinct } from 'rxjs/operators';

type Person = {
  firstName: string;
  lastName: string;
  age: number;
};

const people$ = from([
  { firstName: 'علی', lastName: 'احمدی', age: 25 },
  { firstName: 'فاطمه', lastName: 'محمدی', age: 30 },
  { firstName: 'علی', lastName: 'احمدی', age: 25 }, // duplicate name
  { firstName: 'محمد', lastName: 'حسینی', age: 28 },
  { firstName: 'فاطمه', lastName: 'محمدی', age: 30 } // duplicate name
]);

people$
  .pipe(distinct(person => `${person.firstName} ${person.lastName}`))
  .subscribe({
    next: person => console.log('Unique person:', person),
    complete: () => console.log('People completed!')
  });
// Output: Unique people by full name
```

## 🔄 Behavior

1. **First Occurrence**: Emits the first occurrence of each unique value
2. **Key Tracking**: Maintains an internal set of seen keys
3. **Memory Usage**: Stores keys in memory until the observable completes
4. **Completion**: Completes when the source observable completes
5. **Error Handling**: If the source emits an error, it's passed through unchanged

## ⚠️ Important Notes

- **Memory Management**: The operator keeps track of all seen keys in memory
- **Key Equality**: Uses strict equality (`===`) for key comparison
- **Order Preservation**: Maintains the order of first occurrences
- **Performance**: Consider memory usage for streams with many unique values
- **Type Safety**: TypeScript can infer types correctly with key selectors

## 🎯 Use Cases

1. **Search Deduplication**: Prevent duplicate search requests
2. **User Management**: Ensure unique user IDs in streams
3. **Data Processing**: Remove duplicate data entries
4. **Event Handling**: Process unique events only
5. **Caching**: Implement cache invalidation strategies
6. **State Management**: Maintain unique state values
7. **API Optimization**: Avoid redundant API calls

## 🔗 Related Operators

- **`distinctUntilChanged`**: Remove consecutive duplicate values
- **`distinctUntilKeyChanged`**: Remove consecutive duplicates by key
- **`filter`**: Filter values based on custom logic
- **`map`**: Transform values before distinct checking
- **`switchMap`**: Combine with distinct for API calls
- **`debounceTime`**: Combine for time-based deduplication

## 📁 Related Files

- `src/utils/distinct.ts` - Implementation examples
- `src/components/` - React components using distinct operator

## 🚀 Best Practices

1. **Key Selection**: Choose appropriate keys for your use case
2. **Memory Awareness**: Be mindful of memory usage with large datasets
3. **Early Application**: Apply distinct early in the pipeline when possible
4. **Type Safety**: Use TypeScript for better type inference
5. **Testing**: Test with edge cases and duplicate scenarios

## 💡 Tips

- Use `distinct` with `switchMap` to prevent duplicate API calls
- Combine with `map` to transform data before deduplication
- Consider `distinctUntilChanged` for consecutive duplicates
- Use meaningful key selectors for complex objects
- Monitor memory usage in long-running applications

## 🔍 Advanced Examples

### Distinct with Flushes

```typescript
import { from, interval } from 'rxjs';
import { distinct, take } from 'rxjs/operators';

const data$ = from([1, 2, 1, 3, 2, 4, 1, 5]);
const flush$ = interval(3000); // Clear every 3 seconds

data$
  .pipe(
    distinct(undefined, flush$), // Use flushes to clear memory
    take(10)
  )
  .subscribe(console.log);
```

### Combining Distinct with Other Operators

```typescript
import { from } from 'rxjs';
import { distinct, map, filter } from 'rxjs/operators';

const numbers$ = from([1, 2, 2, 3, 4, 4, 5, 6, 6, 7]);

const processedNumbers$ = numbers$.pipe(
  distinct(), // Remove duplicates
  filter(num => num > 2), // Only numbers greater than 2
  map(num => num * 2) // Double the values
);

processedNumbers$.subscribe(console.log);
// Output: 6, 8, 10, 12, 14
```

### Type-Safe Distinct with Custom Key

```typescript
import { from } from 'rxjs';
import { distinct } from 'rxjs/operators';

type User = {
  id: number;
  name: string;
  email: string;
};

const users$ = from([
  { id: 1, name: 'علی', email: 'ali@example.com' },
  { id: 2, name: 'فاطمه', email: 'fatemeh@example.com' },
  { id: 1, name: 'علی', email: 'ali@example.com' }, // duplicate
  { id: 3, name: 'محمد', email: 'mohammad@example.com' }
]);

users$
  .pipe(distinct((user: User) => user.id))
  .subscribe({
    next: (user: User) => console.log('Unique user:', user),
    complete: () => console.log('Users processing completed!')
  });
```

## 🆚 Distinct vs DistinctUntilChanged

| Feature | `distinct` | `distinctUntilChanged` |
|---------|------------|------------------------|
| **Memory Usage** | Stores all seen keys | Only stores previous value |
| **Use Case** | Remove all duplicates | Remove consecutive duplicates |
| **Performance** | Higher memory usage | Lower memory usage |
| **Example** | `[1,2,1,3,2]` → `[1,2,3]` | `[1,2,1,3,2]` → `[1,2,1,3,2]` |

## 🐛 Common Pitfalls

1. **Memory Leaks**: Forgetting to complete observables with distinct
2. **Wrong Key Selection**: Choosing keys that don't represent true uniqueness
3. **Performance Issues**: Using distinct on high-frequency streams without considering memory
4. **Type Errors**: Not providing proper types for key selector functions
5. **Order Dependencies**: Assuming specific order of emissions after distinct

## 📊 Performance Considerations

- **Memory**: O(n) where n is the number of unique keys
- **Time**: O(1) for key lookup using Set
- **Best Case**: When most values are duplicates
- **Worst Case**: When all values are unique
- **Recommendation**: Use `distinctUntilChanged` for consecutive duplicates
