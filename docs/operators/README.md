# RxJS Operators Documentation

This folder contains documentation for various RxJS operators used in the project.

## 📁 Files Covered

- [Transformation Operators](./transformation-operators.md) - `map()`, `pluck()`, `filter()`
- [Filter Operator](./filter-operator.md) - Conditional filtering based on predicates
- [DebounceTime Operator](./debounceTime-operator.md) - Time-based filtering
- [Take Operator](./take-operator.md) - Limiting observable emissions
- [TakeWhile Operator](./takeWhile-operator.md) - Conditional filtering based on predicates
- [TakeLast Operator](./takeLast-operator.md) - Getting the last N values from completed observables
- [Distinct Operator](./distinct-operator.md) - Removing duplicate values from observables
- [Publish Operator](./publish-operator.md) - Converting cold observables to hot observables
- [Subject Operator](./subject-operator.md) - Multicasting values to multiple subscribers

## 🎯 Learning Objectives

After studying these files, you should understand:

1. **Data Transformation**: How to modify emitted values using operators
2. **Data Filtering**: How to conditionally emit values
3. **Time-based Operations**: How to handle timing in data streams
4. **Operator Chaining**: How to combine multiple operators using `pipe()`
5. **Error Handling**: How to handle errors in operator chains
6. **Multicasting**: How to share data streams between multiple subscribers

## 🔗 Related Files

- `src/utils/rxjs.js` - Demonstrates multiple operators (`map`, `pluck`, `filter`)
- `src/utils/filter.ts` - Demonstrates `filter()` operator
- `src/utils/debounceTime.ts` - Demonstrates `debounceTime()` operator
- `src/utils/take.ts` - Demonstrates `take()` operator
- `src/utils/takeWhile.ts` - Demonstrates `takeWhile()` operator
- `src/utils/takeLast.ts` - Demonstrates `takeLast()` operator
- `src/utils/distinct.ts` - Demonstrates `distinct()` operator
- `src/utils/publish.ts` - Demonstrates `publish()` operator
- `src/utils/subject.ts` - Demonstrates various Subject types and patterns

## 💡 Key Concepts

- **Operator Piping**: Using `pipe()` to chain operators
- **Pure Functions**: Operators don't modify the source observable
- **Error Propagation**: How errors flow through operator chains
- **Memory Management**: Understanding subscription cleanup
