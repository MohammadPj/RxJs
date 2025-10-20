import {from, interval} from "rxjs";

const orderList = ["order1", "order2", "order3", "order4", "order5"]
const orders$ = from(orderList)

orders$.subscribe(data => {

  const seqNum$ = interval(2000)

  seqNum$.subscribe(num => {

    if(num < 5) {
      console.log('num', num);
      console.log('data', data)
    }
  })
})