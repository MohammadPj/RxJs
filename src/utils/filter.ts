import { from, of, interval, range } from 'rxjs';
import { filter, take } from 'rxjs/operators';

// مثال 1: فیلتر کردن اعداد زوج
// filter operator فقط مقادیری را که شرط مشخص شده را برآورده می‌کنند، عبور می‌دهد

const numbers$ = from([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

const evenNumbers$ = numbers$.pipe(
  filter(num => num % 2 === 0) // فقط اعداد زوج
);

evenNumbers$.subscribe({
  next: (value) => console.log('عدد زوج:', value),
  complete: () => console.log('فیلتر اعداد زوج تمام شد!')
});

// مثال 2: فیلتر کردن نام‌های با طول مشخص
const names$ = of('علی', 'محمد', 'فاطمه', 'زهرا', 'حسن', 'مریم', 'احمد');

const longNames$ = names$.pipe(
  filter(name => name.length > 4) // فقط نام‌های با بیش از 4 کاراکتر
);

longNames$.subscribe({
  next: (name) => console.log('نام طولانی:', name),
  complete: () => console.log('فیلتر نام‌های طولانی تمام شد!')
});

// مثال 3: فیلتر کردن اعداد مثبت از interval
const intervalNumbers$ = interval(1000).pipe(
  take(10), // فقط 10 عدد اول
  filter(num => num > 5) // فقط اعداد بزرگتر از 5
);

intervalNumbers$.subscribe({
  next: (value) => console.log('عدد بزرگتر از 5:', value),
  complete: () => console.log('فیلتر interval تمام شد!')
});

// مثال 4: فیلتر کردن اشیاء بر اساس ویژگی
type Person = {
  name: string;
  age: number;
  city: string;
};

const people$ = of(
  { name: 'علی', age: 25, city: 'تهران' } as Person,
  { name: 'فاطمه', age: 30, city: 'اصفهان' } as Person,
  { name: 'محمد', age: 18, city: 'شیراز' } as Person,
  { name: 'زهرا', age: 35, city: 'تهران' } as Person,
  { name: 'حسن', age: 22, city: 'مشهد' } as Person
);

const adultsFromTehran$ = people$.pipe(
  filter(person => person.age >= 18 && person.city === 'تهران')
);

adultsFromTehran$.subscribe({
  next: (person) => console.log('بزرگسال تهرانی:', person),
  complete: () => console.log('فیلتر بزرگسالان تهرانی تمام شد!')
});

// مثال 5: فیلتر کردن رشته‌ها بر اساس الگو
const words$ = from(['hello', 'world', 'rxjs', 'javascript', 'typescript', 'angular']);

const wordsWithR$ = words$.pipe(
  filter(word => word.includes('r')) // فقط کلماتی که حرف 'r' دارند
);

wordsWithR$.subscribe({
  next: (word) => console.log('کلمه با حرف r:', word),
  complete: () => console.log('فیلتر کلمات با r تمام شد!')
});

// مثال 6: فیلتر کردن اعداد اول
function isPrime(num: number): boolean {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

const rangeNumbers$ = range(1, 20);

const primeNumbers$ = rangeNumbers$.pipe(
  filter(isPrime) // فقط اعداد اول
);

primeNumbers$.subscribe({
  next: (value) => console.log('عدد اول:', value),
  complete: () => console.log('فیلتر اعداد اول تمام شد!')
});

// مثال 7: فیلتر کردن بر اساس index
const items$ = from(['الف', 'ب', 'ج', 'د', 'ه', 'و', 'ز']);

const oddIndexItems$ = items$.pipe(
  filter((_, index) => index % 2 === 1) // فقط آیتم‌های با index فرد
);

oddIndexItems$.subscribe({
  next: (item) => console.log('آیتم با index فرد:', item),
  complete: () => console.log('فیلتر index فرد تمام شد!')
});

// مثال 8: فیلتر کردن null و undefined
const mixedData$ = of(1, null, 2, undefined, 3, '', 4, 0, 5);

const validNumbers$ = mixedData$.pipe(
  filter(value => value !== null && value !== undefined && value !== '') // فقط مقادیر معتبر
);

validNumbers$.subscribe({
  next: (value) => console.log('مقدار معتبر:', value),
  complete: () => console.log('فیلتر مقادیر معتبر تمام شد!')
});

export { 
  evenNumbers$, 
  longNames$, 
  intervalNumbers$, 
  adultsFromTehran$, 
  wordsWithR$, 
  primeNumbers$, 
  oddIndexItems$, 
  validNumbers$ 
};
