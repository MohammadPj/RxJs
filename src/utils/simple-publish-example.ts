import { interval } from "rxjs";
import { publish, refCount, take } from "rxjs/operators";

console.log("=== مثال ساده publish ===");

// مرحله 1: ایجاد Cold Observable
console.log("1. ایجاد Cold Observable...");
const coldSource$ = interval(1000).pipe(
  take(5)
);

// مرحله 2: تبدیل به Hot Observable
console.log("2. تبدیل به Hot Observable...");
const hotSource$ = coldSource$.pipe(publish(), refCount());

console.log("3. اضافه کردن اولین subscriber...");
// مرحله 3: اولین subscriber
hotSource$.subscribe({
  next: (value) => console.log(`👤 Subscriber 1 دریافت کرد: ${value}`),
  complete: () => console.log("✅ Subscriber 1 تمام شد"),
});

console.log("4. منتظر 2.5 ثانیه...");
// مرحله 4: دومین subscriber بعد از 2.5 ثانیه
setTimeout(() => {
  console.log("5. اضافه کردن دومین subscriber...");
  hotSource$.subscribe({
    next: (value) => console.log(`👥 Subscriber 2 دریافت کرد: ${value}`),
    complete: () => console.log("✅ Subscriber 2 تمام شد"),
  });
}, 2500);

console.log("6. منتظر بمانید تا ببینید چه اتفاقی می‌افتد...");

// مقایسه با Cold Observable
setTimeout(() => {
  console.log("\n=== مقایسه با Cold Observable ===");
  console.log("7. ایجاد Cold Observable جدید...");

  const anotherCold$ = interval(1000).pipe(
    take(2)
  );
  anotherCold$.subscribe((value) =>
    console.log(`❄️ Cold Subscriber 1: ${value}`)
  );

  setTimeout(() => {
    anotherCold$.subscribe((value) =>
      console.log(`❄️ Cold Subscriber 2: ${value}`)
    );
  }, 2000);
}, 8000);

export {};
