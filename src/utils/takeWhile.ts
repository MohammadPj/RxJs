import { interval, of, from, takeWhile } from 'rxjs';

// مثال 1: استفاده از takeWhile با interval
// takeWhile تا زمانی که شرط برقرار باشد، مقادیر را می‌گیرد
const numbers$ = interval(1000); // هر ثانیه یک عدد تولید می‌کند

const numbersUnderFive$ = numbers$.pipe(
  takeWhile(value => value < 5) // تا زمانی که عدد کمتر از 5 باشد
);

numbersUnderFive$.subscribe({
  next: (value) => console.log('عدد کمتر از 5:', value),
  complete: () => console.log('تمام اعداد کمتر از 5 چاپ شد! --------------------------------')
});

// مثال 2: استفاده با آرایه‌ای از اعداد
const numbersArray$ = from([1, 3, 5, 7, 9, 2, 4, 6, 8]);

const evenNumbers$ = numbersArray$.pipe(
  takeWhile(value => value % 2 !== 0) // تا زمانی که عدد فرد باشد
);

evenNumbers$.subscribe({
  next: (value) => console.log('عدد فرد:', value),
  complete: () => console.log('اولین عدد زوج پیدا شد! --------------------------------')
});

// مثال 3: استفاده با رشته‌ها
const words$ = of('سلام', 'دنیا', 'برنامه‌نویسی', 'جاوااسکریپت', 'ری‌اکت');

const shortWords$ = words$.pipe(
  takeWhile(word => word.length <= 6) // تا زمانی که طول کلمه کمتر یا مساوی 6 باشد
);

shortWords$.subscribe({
  next: (word) => console.log('کلمه کوتاه:', word),
  complete: () => console.log('کلمه‌های کوتاه تمام شد! --------------------------------')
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
  { name: 'حسن', age: 28 }
]);

const youngPeople$ = people$.pipe(
  takeWhile(person => person.age < 30) // تا زمانی که سن کمتر از 30 باشد
);

youngPeople$.subscribe({
  next: (person) => console.log('شخص جوان:', person.name, '- سن:', person.age),
  complete: () => console.log('لیست افراد جوان تمام شد! --------------------------------')
});

// مثال 5: استفاده با timer و شرط پیچیده
import { timer } from 'rxjs';

const timer$ = timer(0, 200); // هر 200 میلی‌ثانیه یک عدد

const limitedTimer$ = timer$.pipe(
  takeWhile(value => value < 10 && value % 2 === 0) // اعداد زوج کمتر از 10
);

limitedTimer$.subscribe({
  next: (value) => console.log('عدد زوج:', value),
  complete: () => console.log('تایمر تمام شد! --------------------------------')
});

// مثال 6: استفاده با takeWhile و map
const scores$ = from([85, 92, 78, 95, 88, 76, 90]);

const highScores$ = scores$.pipe(
  takeWhile(score => score >= 80), // تا زمانی که نمره بالای 80 باشد
  // map(score => `نمره عالی: ${score}`) // اگر بخواهیم نمرات را تغییر دهیم
);

highScores$.subscribe({
  next: (score) => console.log('نمره بالا:', score),
  complete: () => console.log('نمرات بالا تمام شد! --------------------------------')
});

export { 
  numbersUnderFive$, 
  evenNumbers$, 
  shortWords$, 
  youngPeople$, 
  limitedTimer$, 
  highScores$ 
};
