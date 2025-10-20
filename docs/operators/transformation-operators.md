# Transformation Operators Documentation

**File**: `src/utils/rxjs.js`

## 📖 Overview

This file demonstrates multiple RxJS operators working together: `pluck()`, `filter()`, and `map()`. It shows how to process user data through a pipeline of transformations and handle errors.

## 🎯 What This File Demonstrates

This file shows how to:
- Extract nested properties using `pluck()`
- Filter data based on conditions using `filter()`
- Transform data using `map()`
- Chain multiple operators using `pipe()`
- Handle errors in operator chains
- Create custom observers with error handling

## 📝 Code Explanation

### Data Structure
```javascript
const users = {
  data: [
    { name: "John", age: 12, status: "active" },
    { name: "Jane", age: 14, status: "inactive" },
    // ... more users
  ]
};
```

### Operator Chain
```javascript
const observable = new Observable((subscriber) => {
  subscriber.next(users2);
  subscriber.next(users);
  subscriber.next(users2);
}).pipe(
  pluck('data'),                    // Extract 'data' property
  filter((value) => value.length >= 5), // Keep only arrays with 5+ items
  map((value) => {                  // Calculate average age
    return value.reduce((sum, user) => sum + user.age, 0) / value.length;
  }),
  map((value) => {                  // Validate age
    if(value < 18) throw new Error('Age is less than 18');
    else return value
  })
);
```

## 🔍 Expected Output

```
observer got a value: 21.6
observer got an error: Age is less than 18
observer got a value: 21.6
```

## 💡 Learning Notes

### Operator Breakdown

1. **`pluck('data')`**: Extracts the `data` property from each emitted object
2. **`filter(value => value.length >= 5)`**: Only passes through arrays with 5 or more items
3. **`map()` (first)**: Calculates the average age of users
4. **`map()` (second)**: Validates that average age is 18 or above

### When to Use Each Operator

- **`pluck()`**: ✅ When you need to extract a specific property from objects
- **`filter()`**: ✅ When you need to conditionally emit values
- **`map()`**: ✅ When you need to transform emitted values

## 🚀 Try These Variations

1. **Different Filter**: `filter(user => user.status === 'active')`
2. **Multiple Plucks**: `pluck('data', 'users')` for nested properties
3. **Error Recovery**: Add `catchError()` to handle errors gracefully

## ⚠️ Important Concepts

### Error Handling
- Errors in operator chains stop the stream
- Use `catchError()` to recover from errors
- Custom observers can handle errors separately

### Operator Chaining
- Operators are applied in sequence (left to right)
- Each operator receives the output of the previous one
- Use `pipe()` to combine multiple operators

## 🔗 Related Concepts

- **Operator Piping**: Combining multiple operators
- **Error Propagation**: How errors flow through chains
- **Data Transformation**: Converting data from one format to another
- **Conditional Logic**: Using filters to control data flow
