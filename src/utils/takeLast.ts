import { interval, of, from, takeLast, timer, take } from 'rxjs';

// مثال 1: استفاده از takeLast با interval
// takeLast آخرین تعداد مشخصی از مقادیر را از observable می‌گیرد
const numbers$ = interval(1000); // هر ثانیه یک عدد تولید می‌کند

const lastThreeNumbers$ = numbers$.pipe(
  take(10), // ابتدا 10 عدد بگیر
  takeLast(3) // سپس آخرین 3 عدد را نگه دار
);

lastThreeNumbers$.subscribe({
  next: (value) => console.log('آخرین عدد:', value),
  complete: () => console.log('آخرین اعداد چاپ شد! --------------------------------')
});

// مثال 2: استفاده با آرایه‌ای از اعداد
const numbersArray$ = from([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

const lastFiveNumbers$ = numbersArray$.pipe(
  takeLast(5) // آخرین 5 عدد
);

lastFiveNumbers$.subscribe({
  next: (value) => console.log('آخرین عدد از آرایه:', value),
  complete: () => console.log('آخرین اعداد آرایه چاپ شد! --------------------------------')
});

// مثال 3: استفاده با رشته‌ها
const words$ = of('سلام', 'دنیا', 'برنامه‌نویسی', 'جاوااسکریپت', 'ری‌اکت', 'RxJS');

const lastTwoWords$ = words$.pipe(
  takeLast(2) // آخرین 2 کلمه
);

lastTwoWords$.subscribe({
  next: (word) => console.log('آخرین کلمه:', word),
  complete: () => console.log('آخرین کلمات چاپ شد! --------------------------------')
});

// مثال 4: استفاده با اشیاء
interface Person {
  name: string;
  age: number;
}

const people$ = from([
  { name: 'علی', age: 25 },
  { name: 'فاطمه', age: 30 },
  { name: 'محمد', age: 22 },
  { name: 'زهرا', age: 35 },
  { name: 'حسن', age: 28 },
  { name: 'مریم', age: 32 }
]);

const lastThreePeople$ = people$.pipe(
  takeLast(3) // آخرین 3 نفر
);

lastThreePeople$.subscribe({
  next: (person: Person) => console.log('آخرین شخص:', person.name, '- سن:', person.age),
  complete: () => console.log('آخرین افراد چاپ شد! --------------------------------')
});

// مثال 5: استفاده با timer
const timer$ = timer(0, 500); // هر 500 میلی‌ثانیه یک عدد

const lastTwoFromTimer$ = timer$.pipe(
  take(8), // ابتدا 8 عدد بگیر
  takeLast(2) // سپس آخرین 2 عدد را نگه دار
);

lastTwoFromTimer$.subscribe({
  next: (value) => console.log('آخرین عدد از تایمر:', value),
  complete: () => console.log('آخرین اعداد تایمر چاپ شد! --------------------------------')
});

// مثال 6: استفاده با takeLast و map
const scores$ = from([85, 92, 78, 95, 88, 76, 90, 87, 93, 89]);

const lastThreeScores$ = scores$.pipe(
  takeLast(3) // آخرین 3 نمره
);

lastThreeScores$.subscribe({
  next: (score) => console.log('آخرین نمره:', score),
  complete: () => console.log('آخرین نمرات چاپ شد! --------------------------------')
});

// مثال 7: استفاده با takeLast و filter
const mixedNumbers$ = from([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);

const lastEvenNumbers$ = mixedNumbers$.pipe(
  takeLast(5) // آخرین 5 عدد
);

lastEvenNumbers$.subscribe({
  next: (value) => console.log('آخرین عدد:', value),
  complete: () => console.log('آخرین اعداد چاپ شد! --------------------------------')
});

// مثال 8: استفاده با takeLast و delay
import { delay } from 'rxjs/operators';

const delayedNumbers$ = from([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).pipe(
  delay(100) // 100 میلی‌ثانیه تاخیر
);

const lastThreeDelayed$ = delayedNumbers$.pipe(
  takeLast(3) // آخرین 3 عدد
);

lastThreeDelayed$.subscribe({
  next: (value) => console.log('آخرین عدد با تاخیر:', value),
  complete: () => console.log('آخرین اعداد با تاخیر چاپ شد! --------------------------------')
});

export { 
  lastThreeNumbers$, 
  lastFiveNumbers$, 
  lastTwoWords$, 
  lastThreePeople$, 
  lastTwoFromTimer$, 
  lastThreeScores$, 
  lastEvenNumbers$, 
  lastThreeDelayed$ 
};
