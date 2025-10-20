import {from, type Observable} from "rxjs";

const orders = ["Fashion", "Electric", "Mobile", "House"];

const orders$: Observable<string> = from(orders)

orders$.subscribe((data) => {
  console.log('data', data)
})