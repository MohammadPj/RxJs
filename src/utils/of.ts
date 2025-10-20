import {type Observable, of} from "rxjs";

const studentList = ['Mark', 'Ram', 'Sita', 'Lisa']

const students$: Observable<string[]> = of(studentList)

students$.subscribe((data) => {
  console.log('data', data)
})

export {}