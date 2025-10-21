# React Components with RxJS

This folder contains documentation for React components that integrate RxJS observables.

## 📁 Files Covered

- [ArcRx Component](./arc-rx-component.md) - Custom Observable with React state
- [FromEvent Component](./from-event-component.md) - DOM events with RxJS
- [DebounceTime Component](./debounce-time-component.md) - Input debouncing with RxJS

## 🎯 Learning Objectives

After studying these components, you should understand:

1. **React Integration**: How to use RxJS observables in React components
2. **State Management**: Connecting observables to React state
3. **DOM Events**: Converting DOM events to observables
4. **Lifecycle Management**: Proper subscription and cleanup in React
5. **Refs Usage**: Using React refs with RxJS
6. **Debouncing**: Implementing input debouncing for performance
7. **Operator Chaining**: Using multiple RxJS operators together
8. **Event Handling**: Direct DOM event to observable conversion

## 🔗 Related Files

- `src/components/ArcRx.tsx` - Custom observable with React state
- `src/components/FromEvent.tsx` - DOM event handling with RxJS
- `src/components/DebounceTime.tsx` - Input debouncing with RxJS

## 💡 Key Concepts

- **useEffect Hook**: Managing subscriptions in React lifecycle
- **useRef Hook**: Accessing DOM elements for event handling
- **Subscription Cleanup**: Preventing memory leaks in React
- **State Updates**: Connecting observable emissions to React state
- **Debouncing**: Delaying processing until user stops input
- **fromEvent**: Converting DOM events to observables
- **Operators**: Using map, debounceTime, distinctUntilChanged
