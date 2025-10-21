import {Observable, map, pluck, filter, of} from "rxjs";

const users = {
  data: [
    {
      name: "John",
      age: 12,
      status: "active",
    },
    {
      name: "Jane",
      age: 14,
      status: "inactive", 
    },
    {
      name: "Jim",
      age: 16,
      status: "active",
    },
    {
      name: "Jenny", 
      age: 18,
      status: "inactive",
    },
  ],
};

const users2 = {
  data: [
    {
      name: "John",
      age: 18,
      status: "active",
    },
    {
      name: "Jane",
      age: 20,
      status: "inactive", 
    },
    {
      name: "Jim",
      age: 22,
      status: "active",
    },
    {
      name: "Jenny", 
      age: 24,
      status: "inactive",
    },
    {
      name: "Jenny", 
      age: 24,
      status: "inactive",
    },
  ],
};

of('A', 'B', 'C').subscribe(val => console.log(val));

const observable = new Observable((subscriber) => {
  subscriber.next(users2);
  subscriber.next(users);
  subscriber.next(users2);
}).pipe(
  pluck('data'),
    filter((value) => value.length >= 5),
    map((value) => {
      return value.reduce((sum, user) => sum + user.age, 0) / value.length;
    }),
    map((value) => {
      if(value < 18) throw new Error('Age is less than 18');
      else return value
    })
);

const observer = {
  next: (value) => {
    console.log("observer got a value:", value);
  },
  error: (error) => {
    console.log("observer got an error:", error);
  },
  complete: () => {
    console.log("observer got a complete notification");
  },
};

observable.subscribe(observer);


