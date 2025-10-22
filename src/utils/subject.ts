import { Subject, BehaviorSubject, ReplaySubject, AsyncSubject, interval, timer } from 'rxjs';
import { take, tap, map, filter } from 'rxjs/operators';

// Example 1: Basic Subject - Simple message broadcasting
console.log('=== Example 1: Basic Subject - Message Broadcasting ===');
const messageSubject = new Subject<string>();

// Subscribers
messageSubject.subscribe({
  next: message => console.log('Subscriber 1 received:', message),
  complete: () => console.log('Subscriber 1 completed')
});

messageSubject.subscribe({
  next: message => console.log('Subscriber 2 received:', message),
  complete: () => console.log('Subscriber 2 completed')
});

// Emit messages
messageSubject.next('Hello World!');
messageSubject.next('How are you?');
messageSubject.complete();

// Example 2: BehaviorSubject - State management with initial value
console.log('\n=== Example 2: BehaviorSubject - State Management ===');
const stateSubject = new BehaviorSubject<string>('initial');

// First subscriber gets initial value immediately
stateSubject.subscribe({
  next: state => console.log('State Subscriber 1:', state),
  complete: () => console.log('State Subscriber 1 completed')
});

// Update state
stateSubject.next('loading');
stateSubject.next('success');

// New subscriber gets last emitted value
stateSubject.subscribe({
  next: state => console.log('State Subscriber 2 (late):', state),
  complete: () => console.log('State Subscriber 2 completed')
});

stateSubject.next('completed');
stateSubject.complete();

// Example 3: ReplaySubject - Replay previous values to new subscribers
console.log('\n=== Example 3: ReplaySubject - Replay Previous Values ===');
const replaySubject = new ReplaySubject<number>(3); // Keep last 3 values

// First subscriber
replaySubject.subscribe({
  next: value => console.log('Replay Subscriber 1:', value),
  complete: () => console.log('Replay Subscriber 1 completed')
});

// Emit some values
replaySubject.next(1);
replaySubject.next(2);
replaySubject.next(3);
replaySubject.next(4);
replaySubject.next(5);

// New subscriber gets last 3 values (3, 4, 5)
replaySubject.subscribe({
  next: value => console.log('Replay Subscriber 2 (late):', value),
  complete: () => console.log('Replay Subscriber 2 completed')
});

replaySubject.next(6);
replaySubject.complete();

// Example 4: AsyncSubject - Only emit last value when completed
console.log('\n=== Example 4: AsyncSubject - Last Value on Complete ===');
const asyncSubject = new AsyncSubject<number>();

asyncSubject.subscribe({
  next: value => console.log('Async Subscriber 1:', value),
  complete: () => console.log('Async Subscriber 1 completed')
});

asyncSubject.subscribe({
  next: value => console.log('Async Subscriber 2:', value),
  complete: () => console.log('Async Subscriber 2 completed')
});

// Emit values (only last one will be received)
asyncSubject.next(1);
asyncSubject.next(2);
asyncSubject.next(3);
asyncSubject.complete(); // Now subscribers get value 3

// Example 5: Subject with error handling
console.log('\n=== Example 5: Subject with Error Handling ===');
const errorSubject = new Subject<number>();

errorSubject.subscribe({
  next: value => console.log('Error Subscriber 1:', value),
  error: err => console.log('Error Subscriber 1 error:', err.message),
  complete: () => console.log('Error Subscriber 1 completed')
});

errorSubject.subscribe({
  next: value => console.log('Error Subscriber 2:', value),
  error: err => console.log('Error Subscriber 2 error:', err.message),
  complete: () => console.log('Error Subscriber 2 completed')
});

errorSubject.next(1);
errorSubject.next(2);
errorSubject.error(new Error('Something went wrong!'));

// Example 6: Subject as Observable and Observer
console.log('\n=== Example 6: Subject as Observable and Observer ===');
const bridgeSubject = new Subject<number>();

// Use as Observable
bridgeSubject.subscribe({
  next: value => console.log('Bridge Subscriber:', value),
  complete: () => console.log('Bridge Subscriber completed')
});

// Use as Observer (subscribe to another observable)
const source$ = interval(1000).pipe(
  take(3),
  tap(value => console.log('Source emitted:', value))
);

source$.subscribe(bridgeSubject);

// Example 7: BehaviorSubject for form state
console.log('\n=== Example 7: BehaviorSubject for Form State ===');
interface FormState {
  username: string;
  email: string;
  isValid: boolean;
}

const formSubject = new BehaviorSubject<FormState>({
  username: '',
  email: '',
  isValid: false
});

// Form validation subscriber
formSubject.subscribe({
  next: state => {
    const isValid = state.username.length > 0 && state.email.includes('@');
    if (state.isValid !== isValid) {
      formSubject.next({ ...state, isValid });
    }
    console.log('Form state:', state);
  }
});

// Simulate form changes
formSubject.next({ username: 'john', email: '', isValid: false });
formSubject.next({ username: 'john', email: 'john@example.com', isValid: false });

// Example 8: ReplaySubject for caching API responses
console.log('\n=== Example 8: ReplaySubject for API Caching ===');
const apiCacheSubject = new ReplaySubject<{ id: number; name: string; timestamp: number }>(1);

// Simulate API call
function fetchUserData(userId: number) {
  console.log(`Fetching data for user ${userId}...`);
  return timer(1000).pipe(
    map(() => ({ id: userId, name: `User ${userId}`, timestamp: Date.now() }))
  );
}

// First request
fetchUserData(1).subscribe({
  next: data => {
    console.log('API Response 1:', data);
    apiCacheSubject.next(data);
  }
});

// Cache subscriber
apiCacheSubject.subscribe({
  next: data => console.log('Cache Subscriber 1:', data),
  complete: () => console.log('Cache Subscriber 1 completed')
});

// Second request (should use cache)
setTimeout(() => {
  console.log('Second request - should use cache');
  apiCacheSubject.subscribe({
    next: data => console.log('Cache Subscriber 2 (cached):', data),
    complete: () => console.log('Cache Subscriber 2 completed')
  });
}, 2000);

// Example 9: Subject for event handling
console.log('\n=== Example 9: Subject for Event Handling ===');
const clickSubject = new Subject<{ x: number; y: number }>();

// Event handlers
clickSubject.subscribe({
  next: coords => console.log('Click Handler 1 - Position:', coords)
});

clickSubject.subscribe({
  next: coords => console.log('Click Handler 2 - Logging click at:', coords)
});

// Simulate clicks
clickSubject.next({ x: 100, y: 200 });
clickSubject.next({ x: 150, y: 300 });

// Example 10: Subject with operators
console.log('\n=== Example 10: Subject with Operators ===');
const dataSubject = new Subject<number>();

// Process data with operators
dataSubject.pipe(
  filter(value => value > 0),
  map(value => value * 2),
  tap(value => console.log('Processed value:', value))
).subscribe({
  next: value => console.log('Final value:', value),
  complete: () => console.log('Processing completed')
});

// Emit data
dataSubject.next(-1); // Will be filtered out
dataSubject.next(5);  // Will be processed: 5 * 2 = 10
dataSubject.next(3);  // Will be processed: 3 * 2 = 6
dataSubject.complete();

// Example 11: Multiple Subjects coordination
console.log('\n=== Example 11: Multiple Subjects Coordination ===');
const userSubject = new Subject<string>();
const permissionSubject = new Subject<string>();
const accessSubject = new Subject<{ user: string; permission: string }>();

// Combine user and permission
userSubject.subscribe(user => {
  console.log('User logged in:', user);
});

permissionSubject.subscribe(permission => {
  console.log('Permission granted:', permission);
});

// When both user and permission are available, grant access
let currentUser = '';
let currentPermission = '';

userSubject.subscribe(user => {
  currentUser = user;
  if (currentPermission) {
    accessSubject.next({ user: currentUser, permission: currentPermission });
  }
});

permissionSubject.subscribe(permission => {
  currentPermission = permission;
  if (currentUser) {
    accessSubject.next({ user: currentUser, permission: currentPermission });
  }
});

accessSubject.subscribe({
  next: access => console.log('Access granted:', access),
  complete: () => console.log('Access control completed')
});

// Simulate login sequence
userSubject.next('john');
permissionSubject.next('admin');

// Example 12: Subject cleanup and memory management
console.log('\n=== Example 12: Subject Cleanup ===');
const cleanupSubject = new Subject<string>();

const subscription1 = cleanupSubject.subscribe({
  next: value => console.log('Cleanup Subscriber 1:', value),
  complete: () => console.log('Cleanup Subscriber 1 completed')
});

const subscription2 = cleanupSubject.subscribe({
  next: value => console.log('Cleanup Subscriber 2:', value),
  complete: () => console.log('Cleanup Subscriber 2 completed')
});

cleanupSubject.next('Message 1');

// Unsubscribe one subscriber
subscription1.unsubscribe();
console.log('Subscriber 1 unsubscribed');

cleanupSubject.next('Message 2'); // Only subscriber 2 will receive this

// Cleanup remaining subscription
subscription2.unsubscribe();
console.log('All subscribers cleaned up');

cleanupSubject.complete();

// Export subjects for use in other files
export {
  messageSubject,
  stateSubject,
  replaySubject,
  asyncSubject,
  errorSubject,
  bridgeSubject,
  formSubject,
  apiCacheSubject,
  clickSubject,
  dataSubject,
  userSubject,
  permissionSubject,
  accessSubject,
  cleanupSubject
};
