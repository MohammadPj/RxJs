import { interval, timer, Subject, ConnectableObservable } from 'rxjs';
import { publish, tap, take, map, refCount, share, shareReplay } from 'rxjs/operators';

// Example 1: Basic publish operator with refCount
console.log('=== Example 1: Basic publish with refCount ===');
const source$ = interval(1000).pipe(
  tap(value => console.log('Source emitted:', value)),
  take(5)
);

const published$ = source$.pipe(
  publish(),
  refCount()
);

// First subscriber
published$.subscribe({
  next: value => console.log('Subscriber 1:', value),
  complete: () => console.log('Subscriber 1 completed')
});

// Second subscriber (joins after 2 seconds)
setTimeout(() => {
  published$.subscribe({
    next: value => console.log('Subscriber 2:', value),
    complete: () => console.log('Subscriber 2 completed')
  });
}, 2000);

// // Example 2: publish without refCount - manual connect
// console.log('\n=== Example 2: publish without refCount (manual connect) ===');
// const manualSource$ = interval(1000).pipe(
//   tap(value => console.log('Manual source emitted:', value)),
//   take(3)
// );

// const manualPublished$ = manualSource$.pipe(publish()) as ConnectableObservable<number>;

// // Subscribe first
// manualPublished$.subscribe({
//   next: value => console.log('Manual Subscriber 1:', value),
//   complete: () => console.log('Manual Subscriber 1 completed')
// });

// manualPublished$.subscribe({
//   next: value => console.log('Manual Subscriber 2:', value),
//   complete: () => console.log('Manual Subscriber 2 completed')
// });

// // Manually connect after 1 second
// setTimeout(() => {
//   console.log('Connecting manual published observable...');
//   manualPublished$.connect();
// }, 1000);

// // Example 3: publish with share operator comparison
// console.log('\n=== Example 3: publish vs share comparison ===');
// const coldSource$ = timer(0, 1000).pipe(
//   tap(value => console.log('Cold source emitted:', value)),
//   take(3)
// );

// // Cold observable - each subscriber gets separate execution
// console.log('--- Cold Observable ---');
// coldSource$.subscribe(value => console.log('Cold Subscriber 1:', value));
// coldSource$.subscribe(value => console.log('Cold Subscriber 2:', value));

// setTimeout(() => {
//   // Hot observable with publish
//   console.log('\n--- Hot Observable with publish ---');
//   const hotSource$ = timer(0, 1000).pipe(
//     tap(value => console.log('Hot source emitted:', value)),
//     take(3),
//     publish(),
//     refCount()
//   );

//   hotSource$.subscribe(value => console.log('Hot Subscriber 1:', value));
//   hotSource$.subscribe(value => console.log('Hot Subscriber 2:', value));
// }, 4000);

// // Example 4: publish with shareReplay
// console.log('\n=== Example 4: publish with shareReplay ===');
// const replaySource$ = interval(1000).pipe(
//   tap(value => console.log('Replay source emitted:', value)),
//   take(4)
// );

// const replayPublished$ = replaySource$.pipe(
//   shareReplay(2) // Keep last 2 values for new subscribers
// );

// // First subscriber
// replayPublished$.subscribe({
//   next: value => console.log('Replay Subscriber 1:', value),
//   complete: () => console.log('Replay Subscriber 1 completed')
// });

// // Second subscriber joins late but gets last 2 values
// setTimeout(() => {
//   console.log('Late subscriber joining...');
//   replayPublished$.subscribe({
//     next: value => console.log('Replay Subscriber 2 (late):', value),
//     complete: () => console.log('Replay Subscriber 2 completed')
//   });
// }, 3500);

// // Example 5: Real-world scenario - shared API call
// console.log('\n=== Example 5: Shared API call scenario ===');
// function simulateApiCall() {
//   return timer(2000).pipe(
//     map(() => ({ data: 'API Response', timestamp: Date.now() })),
//     tap(() => console.log('API call executed'))
//   );
// }

// const apiCall$ = simulateApiCall().pipe(
//   publish(),
//   refCount()
// );

// // Multiple components requesting same data
// apiCall$.subscribe({
//   next: response => console.log('Component A received:', response),
//   complete: () => console.log('Component A completed')
// });

// apiCall$.subscribe({
//   next: response => console.log('Component B received:', response),
//   complete: () => console.log('Component B completed')
// });

// // Example 6: publish with custom subject
// console.log('\n=== Example 6: publish with custom subject ===');
// const customSubject = new Subject<number>();
// const customSource$ = interval(1000).pipe(
//   tap(value => console.log('Custom source emitted:', value)),
//   take(3)
// );

// const customPublished$ = customSource$.pipe(
//   publish(() => customSubject)
// ) as ConnectableObservable<number>;

// customPublished$.subscribe({
//   next: value => console.log('Custom Subscriber 1:', value),
//   complete: () => console.log('Custom Subscriber 1 completed')
// });

// customPublished$.subscribe({
//   next: value => console.log('Custom Subscriber 2:', value),
//   complete: () => console.log('Custom Subscriber 2 completed')
// });

// // Connect after 1 second
// setTimeout(() => {
//   console.log('Connecting custom published observable...');
//   customPublished$.connect();
// }, 1000);

// // Example 7: publish with error handling
// console.log('\n=== Example 7: publish with error handling ===');
// const errorSource$ = interval(1000).pipe(
//   tap(value => {
//     if (value === 2) {
//       throw new Error('Simulated error');
//     }
//     console.log('Error source emitted:', value);
//   }),
//   take(5)
// );

// const errorPublished$ = errorSource$.pipe(
//   publish(),
//   refCount()
// );

// errorPublished$.subscribe({
//   next: value => console.log('Error Subscriber 1:', value),
//   error: err => console.log('Error Subscriber 1 error:', err.message),
//   complete: () => console.log('Error Subscriber 1 completed')
// });

// errorPublished$.subscribe({
//   next: value => console.log('Error Subscriber 2:', value),
//   error: err => console.log('Error Subscriber 2 error:', err.message),
//   complete: () => console.log('Error Subscriber 2 completed')
// });

// // Example 8: publish with share operator (modern alternative)
// console.log('\n=== Example 8: share operator (modern alternative) ===');
// const shareSource$ = interval(1000).pipe(
//   tap(value => console.log('Share source emitted:', value)),
//   take(3)
// );

// const shared$ = shareSource$.pipe(share());

// shared$.subscribe({
//   next: value => console.log('Share Subscriber 1:', value),
//   complete: () => console.log('Share Subscriber 1 completed')
// });

// shared$.subscribe({
//   next: value => console.log('Share Subscriber 2:', value),
//   complete: () => console.log('Share Subscriber 2 completed')
// });

// export { publish, refCount, share, shareReplay };
