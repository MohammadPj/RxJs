import { interval, take } from 'rxjs';

// مثال ساده از take operator
// take operator فقط تعداد مشخصی از مقادیر را از observable می‌گیرد

// مثال 1: گرفتن 5 عدد اول از interval
const numbers$ = interval(1000); // هر ثانیه یک عدد تولید می‌کند

const firstFiveNumbers$ = numbers$.pipe(
  take(5) // فقط 5 عدد اول را بگیر
);

// subscribe کردن
firstFiveNumbers$.subscribe({
  next: (value) => console.log('عدد:', value),
  complete: () => console.log('تمام شد!')
});

// مثال 2: گرفتن 3 عدد اول از of operator
import { of } from 'rxjs'; 

const fruits$ = of('سیب', 'موز', 'پرتقال', 'انگور', 'کیوی');

const firstThreeFruits$ = fruits$.pipe(
  take(3) // فقط 3 میوه اول
);

firstThreeFruits$.subscribe({
  next: (fruit) => console.log('میوه:', fruit),
  complete: () => console.log('لیست میوه‌ها تمام شد!')
});

// مثال 3: استفاده با timer
import { timer } from 'rxjs';

const timer$ = timer(0, 500); // هر 500 میلی‌ثانیه یک عدد

const limitedTimer$ = timer$.pipe(
  take(4) // فقط 4 عدد اول
);

limitedTimer$.subscribe({
  next: (value) => console.log('تایمر:', value),
  complete: () => console.log('تایمر تمام شد!')
});

export { firstFiveNumbers$, firstThreeFruits$, limitedTimer$ };
