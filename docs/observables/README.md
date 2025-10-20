# Observable Creation Methods

This folder contains documentation for different ways to create observables in RxJS.

## 📁 Files Covered

- [of Operator](./of-operator.md) - Creating observables from static values
- [from Operator](./from-operator.md) - Creating observables from arrays, promises, and iterables
- [interval Operator](./interval-operator.md) - Creating time-based observables

## 🎯 Learning Objectives

After studying these files, you should understand:

1. **Static Data**: How to emit predefined values using `of()`
2. **Iterable Data**: How to emit values from arrays using `from()`
3. **Time-based Data**: How to create observables that emit values over time using `interval()`
4. **Subscription Patterns**: How to subscribe to observables and handle emitted values

## 🔗 Related Files

- `src/utils/of.ts` - Demonstrates `of()` operator
- `src/utils/from.ts` - Demonstrates `from()` operator  
- `src/utils/interval.ts` - Demonstrates `interval()` operator

## 💡 Key Concepts

- **Cold Observables**: Observables that start emitting when subscribed
- **Synchronous vs Asynchronous**: Understanding when observables emit immediately vs over time
- **Subscription Lifecycle**: How to properly subscribe and unsubscribe from observables
