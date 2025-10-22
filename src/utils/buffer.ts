import { from, interval, timer, Subject } from 'rxjs';
import { buffer, bufferTime, bufferCount, bufferWhen, bufferToggle } from 'rxjs/operators';

// مثال 1: buffer با timer - جمع‌آوری مقادیر در بازه‌های زمانی مشخص
// buffer operator مقادیر را تا زمانی که observable مشخص شده emit نکند، جمع‌آوری می‌کند

// const numbers$ = interval(500); // هر 500 میلی‌ثانیه یک عدد

// const bufferedNumbers$ = numbers$.pipe(
//   buffer(timer(1000)) // هر 2 ثانیه یکبار مقادیر جمع‌آوری شده را emit می‌کند
// );

// bufferedNumbers$.subscribe({
//   next: (values) => console.log('مقادیر جمع‌آوری شده:', values),
//   complete: () => console.log('buffer با timer تمام شد!')
// });

// // مثال 2: bufferTime - جمع‌آوری مقادیر در بازه‌های زمانی ثابت
// const rapidNumbers$ = interval(200); // هر 200 میلی‌ثانیه

// const timeBuffered$ = rapidNumbers$.pipe(
//   bufferTime(1000) // هر 1 ثانیه مقادیر جمع‌آوری شده را emit می‌کند
// );

// timeBuffered$.subscribe({
//   next: (values) => console.log('مقادیر در بازه زمانی:', values),
//   complete: () => console.log('bufferTime تمام شد!')
// });

// // مثال 3: bufferCount - جمع‌آوری تعداد مشخصی از مقادیر
// const items$ = from(['الف', 'ب', 'ج', 'د', 'ه', 'و', 'ز', 'ح', 'ط', 'ی']);

// const countBuffered$ = items$.pipe(
//   bufferCount(3) // هر 3 آیتم یکبار مقادیر جمع‌آوری شده را emit می‌کند
// );

// countBuffered$.subscribe({
//   next: (values) => console.log('3 آیتم جمع‌آوری شده:', values),
//   complete: () => console.log('bufferCount تمام شد!')
// });

// مثال 4: bufferCount با skip - جمع‌آوری با پرش
// const moreItems$ = from(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']);

// const skipBuffered$ = moreItems$.pipe(
//   bufferCount(3, 2) // هر 3 آیتم جمع‌آوری کن، اما 2 آیتم پرش کن
// );

// skipBuffered$.subscribe({
//   next: (values) => console.log('3 آیتم با پرش:', values),
//   complete: () => console.log('bufferCount با skip تمام شد!')
// });

// // مثال 5: bufferWhen - جمع‌آوری بر اساس شرط
// const data$ = interval(300);

// const conditionalBuffered$ = data$.pipe(
//   bufferWhen(() => timer(Math.random() * 2000 + 1000)) // زمان تصادفی بین 1 تا 3 ثانیه
// );

// conditionalBuffered$.subscribe({
//   next: (values) => console.log('مقادیر با شرط تصادفی:', values),
//   complete: () => console.log('bufferWhen تمام شد!')
// });

// // مثال 6: bufferToggle - جمع‌آوری با کنترل دستی
// const source$ = interval(400);
// const opening$ = interval(2000); // هر 2 ثانیه شروع کن
// const closing$ = () => timer(1500); // بعد از 1.5 ثانیه تمام کن

// const toggleBuffered$ = source$.pipe(
//   bufferToggle(opening$, closing$)
// );

// toggleBuffered$.subscribe({
//   next: (values) => console.log('مقادیر با toggle:', values),
//   complete: () => console.log('bufferToggle تمام شد!')
// });

// // مثال 7: buffer با Subject برای کنترل دستی
// const manualSource$ = interval(500);
// const bufferControl$ = new Subject<void>();

// const manualBuffered$ = manualSource$.pipe(
//   buffer(bufferControl$) // با emit کردن bufferControl$ مقادیر جمع‌آوری شده منتشر می‌شوند
// );

// manualBuffered$.subscribe({
//   next: (values) => console.log('مقادیر کنترل دستی:', values),
//   complete: () => console.log('buffer دستی تمام شد!')
// });

// // کنترل دستی buffer
// setTimeout(() => bufferControl$.next(), 2000); // بعد از 2 ثانیه
// setTimeout(() => bufferControl$.next(), 4000); // بعد از 4 ثانیه
// setTimeout(() => bufferControl$.next(), 6000); // بعد از 6 ثانیه

// // مثال 8: buffer برای پردازش batch داده‌ها
type User = {
  id: number;
  name: string;
  email: string;
};

const users$ = from([
  { id: 1, name: 'علی', email: 'ali@example.com' } as User,
  { id: 2, name: 'فاطمه', email: 'fateme@example.com' } as User,
  { id: 3, name: 'محمد', email: 'mohammad@example.com' } as User,
  { id: 4, name: 'زهرا', email: 'zahra@example.com' } as User,
  { id: 5, name: 'حسن', email: 'hasan@example.com' } as User,
  { id: 6, name: 'مریم', email: 'maryam@example.com' } as User
]);

const batchProcessedUsers$ = users$.pipe(
  bufferCount(2) // هر 2 کاربر یکبار پردازش کن
);

batchProcessedUsers$.subscribe({
  next: (userBatch) => {
    console.log('پردازش batch کاربران:', userBatch);
    // در اینجا می‌توانید batch را به سرور ارسال کنید
  },
  complete: () => console.log('پردازش batch تمام شد!')
});

// // مثال 9: buffer برای جمع‌آوری کلیک‌ها
// const clickEvents$ = interval(100); // شبیه‌سازی کلیک‌ها

// const clickBuffer$ = clickEvents$.pipe(
//   bufferTime(2000) // کلیک‌های 2 ثانیه را جمع‌آوری کن
// );

// clickBuffer$.subscribe({
//   next: (clicks) => {
//     console.log(`تعداد کلیک در 2 ثانیه: ${clicks.length}`);
//     if (clicks.length > 5) {
//       console.log('کلیک‌های زیاد! ممکن است spam باشد');
//     }
//   },
//   complete: () => console.log('جمع‌آوری کلیک‌ها تمام شد!')
// });

// // مثال 10: buffer برای ذخیره‌سازی موقت داده‌ها
// const sensorData$ = interval(100); // داده‌های سنسور

// const sensorBuffer$ = sensorData$.pipe(
//   bufferTime(5000) // هر 5 ثانیه داده‌ها را ذخیره کن
// );

// sensorBuffer$.subscribe({
//   next: (sensorReadings) => {
//     console.log('داده‌های سنسور ذخیره شده:', sensorReadings.length, 'خوانش');
//     // در اینجا می‌توانید داده‌ها را به دیتابیس ذخیره کنید
//   },
//   complete: () => console.log('ذخیره‌سازی سنسور تمام شد!')
// });

// export { 
//   bufferedNumbers$, 
//   timeBuffered$, 
//   countBuffered$, 
//   skipBuffered$, 
//   conditionalBuffered$, 
//   toggleBuffered$, 
//   manualBuffered$, 
//   batchProcessedUsers$, 
//   clickBuffer$, 
//   sensorBuffer$ 
// };
