import {fromEvent} from "rxjs";
import {useEffect, useRef} from "react";

const FromEvent = () => {
  const btnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const buttonEl = btnRef.current

    if(buttonEl) {
    const buttonObservable$ = fromEvent(buttonEl, 'click')
    buttonObservable$.subscribe(data => {
      console.log('data', data)
    })
    }
  }, [])

  return (
    <div>
      <button ref={btnRef} >click me</button>
    </div>
  );
};

export default FromEvent;