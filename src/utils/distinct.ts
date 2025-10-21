import { of, from } from 'rxjs';
import { distinct, distinctUntilChanged, distinctUntilKeyChanged } from 'rxjs/operators';

// Example 1: Basic distinct operator
console.log('=== Example 1: Basic distinct ===');
const numbers$ = of(1, 2, 2, 3, 3, 3, 4, 5, 5, 1);

numbers$
  .pipe(distinct())
  .subscribe({
    next: value => console.log('Distinct number:', value),
    complete: () => console.log('Completed!')
  });

// Example 2: distinct with objects using keySelector
console.log('\n=== Example 2: distinct with objects ===');
const users$ = from([
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 1, name: 'Alice' }, // duplicate
  { id: 3, name: 'Charlie' },
  { id: 2, name: 'Bob' }, // duplicate
  { id: 4, name: 'David' }
]);

users$
  .pipe(distinct(user => user.id))
  .subscribe({
    next: user => console.log('Unique user:', user),
    complete: () => console.log('Users completed!')
  });

// Example 3: distinctUntilChanged - only emit when value changes
console.log('\n=== Example 3: distinctUntilChanged ===');
const temperature$ = of(20, 20, 21, 21, 21, 22, 22, 23, 20, 20);

temperature$
  .pipe(distinctUntilChanged())
  .subscribe({
    next: temp => console.log('Temperature changed to:', temp),
    complete: () => console.log('Temperature monitoring completed!')
  });

// Example 4: distinctUntilKeyChanged with objects
console.log('\n=== Example 4: distinctUntilKeyChanged ===');
const statusUpdates$ = from([
  { id: 1, status: 'online' },
  { id: 1, status: 'online' }, // same status
  { id: 1, status: 'away' },
  { id: 1, status: 'away' }, // same status
  { id: 1, status: 'offline' },
  { id: 2, status: 'online' }
]);

statusUpdates$
  .pipe(distinctUntilKeyChanged('status'))
  .subscribe({
    next: update => console.log('Status changed:', update),
    complete: () => console.log('Status updates completed!')
  });

// Example 5: distinct with custom comparison function
console.log('\n=== Example 5: distinct with custom comparison ===');
const products$ = from([
  { name: 'Laptop', price: 1000 },
  { name: 'Phone', price: 500 },
  { name: 'Laptop', price: 1200 }, // different price, same name
  { name: 'Tablet', price: 300 },
  { name: 'Phone', price: 500 } // same name and price
]);

products$
  .pipe(
    distinct(product => product.name)
  )
  .subscribe({
    next: product => console.log('Unique product by name:', product),
    complete: () => console.log('Products completed!')
  });

// Example 6: Real-world scenario - preventing duplicate API calls
console.log('\n=== Example 6: Preventing duplicate API calls ===');
const searchTerms$ = from(['react', 'react', 'angular', 'vue', 'vue', 'react', 'svelte']);

searchTerms$
  .pipe(distinct())
  .subscribe({
    next: term => {
      console.log(`Searching for: ${term}`);
      // In real app, this would trigger API call
    },
    complete: () => console.log('Search completed!')
  });

// Example 7: distinctUntilChanged with custom comparison
console.log('\n=== Example 7: distinctUntilChanged with custom comparison ===');
const coordinates$ = from([
  { x: 1, y: 2 },
  { x: 1, y: 2 }, // same coordinates
  { x: 1, y: 3 }, // different y
  { x: 2, y: 3 }, // different x
  { x: 2, y: 3 }, // same coordinates
  { x: 3, y: 4 }
]);

coordinates$
  .pipe(
    distinctUntilChanged((prev, curr) => 
      prev.x === curr.x && prev.y === curr.y
    )
  )
  .subscribe({
    next: coord => console.log('New position:', coord),
    complete: () => console.log('Movement tracking completed!')
  });

export { distinct, distinctUntilChanged, distinctUntilKeyChanged };
