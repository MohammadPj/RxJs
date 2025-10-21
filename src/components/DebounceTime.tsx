import React, { useState, useEffect, useRef } from 'react'
import { fromEvent, debounceTime, distinctUntilChanged, map, take } from 'rxjs'

export default function DebounceTime() {
  const [search, setSearch] = useState<string>("");
  const [debouncedValue, setDebouncedValue] = useState<string>("");
  const [searchCount, setSearchCount] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!inputRef.current) return;

    const subscription = fromEvent(inputRef.current, 'input')
      .pipe(
        map((event: Event) => (event.target as HTMLInputElement).value),
        debounceTime(3000), // 500ms delay
        take(5),
        distinctUntilChanged() // Only emit when value actually changes
      )
      .subscribe((value) => {
        setDebouncedValue(value);
        setSearchCount(prev => prev + 1)
        console.log('Debounced search:', value);
      });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>DebounceTime Example</h2>
      <p>Type in the input field and see how debounceTime delays the processing:</p>
      
      <div style={{ marginBottom: '20px' }}>
        <label htmlFor="search-input">Search Input: </label>
        <input 
          ref={inputRef}
          id="search-input"
          type="text" 
          onChange={handleChange} 
          value={search}
          placeholder="Type something..."
          style={{
            padding: '8px',
            fontSize: '16px',
            border: '2px solid #ccc',
            borderRadius: '4px',
            width: '300px'
          }}
        />
      </div>

      <div style={{ 
        backgroundColor: '#f5f5f5', 
        padding: '15px', 
        borderRadius: '8px',
        border: '1px solid #ddd',
        color: "black"
      }}>
        <h3>Results:</h3>
        <p><strong>Current Input:</strong> "{search}"</p>
        <p><strong>Debounced Value:</strong> "{debouncedValue}"</p>
        <p><strong>Search Count:</strong> {searchCount}</p>
        <p><strong>Delay:</strong> 500ms</p>
      </div>

      <div style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
        <p><strong>How it works:</strong></p>
        <ul>
          <li>fromEvent listens to DOM input events directly</li>
          <li>map operator extracts the value from the event</li>
          <li>RxJS debounceTime waits 500ms after the last keystroke</li>
          <li>Only then the debounced value is updated</li>
          <li>distinctUntilChanged prevents duplicate emissions</li>
        </ul>
      </div>
    </div>
  )
}
 