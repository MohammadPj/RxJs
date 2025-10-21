import React, { useState } from 'react';
import { interval, timer, ConnectableObservable } from 'rxjs';
import { publish, refCount, tap, take, share, shareReplay } from 'rxjs/operators';

const PublishComponent: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [subscribers, setSubscribers] = useState<number>(0);

  const addLog = (message: string) => {
    setLogs(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  const clearLogs = () => setLogs([]);

  // Example 1: Basic publish with refCount
  const runBasicPublish = () => {
    addLog('=== Basic Publish Example ===');
    
    const source$ = interval(1000).pipe(
      tap(value => addLog(`Source emitted: ${value}`)),
      take(5)
    );

    const published$ = source$.pipe(
      publish(),
      refCount()
    );

    // First subscriber
    published$.subscribe({
      next: value => addLog(`Subscriber 1: ${value}`),
      complete: () => addLog('Subscriber 1 completed')
    });

    // Second subscriber joins after 2 seconds
    setTimeout(() => {
      published$.subscribe({
        next: value => addLog(`Subscriber 2: ${value}`),
        complete: () => addLog('Subscriber 2 completed')
      });
      setSubscribers(2);
    }, 2000);

    setSubscribers(1);
  };

  // Example 2: Manual connect
  const runManualConnect = () => {
    addLog('=== Manual Connect Example ===');
    
    const manualSource$ = interval(1000).pipe(
      tap(value => addLog(`Manual source emitted: ${value}`)),
      take(3)
    );

    const manualPublished$ = manualSource$.pipe(publish()) as ConnectableObservable<number>;

    // Subscribe first
    manualPublished$.subscribe({
      next: value => addLog(`Manual Subscriber 1: ${value}`),
      complete: () => addLog('Manual Subscriber 1 completed')
    });

    manualPublished$.subscribe({
      next: value => addLog(`Manual Subscriber 2: ${value}`),
      complete: () => addLog('Manual Subscriber 2 completed')
    });

    // Manually connect after 1 second
    setTimeout(() => {
      addLog('Connecting manual published observable...');
      manualPublished$.connect();
    }, 1000);

    setSubscribers(2);
  };

  // Example 3: Share operator (modern alternative)
  const runShareExample = () => {
    addLog('=== Share Operator Example ===');
    
    const shareSource$ = interval(1000).pipe(
      tap(value => addLog(`Share source emitted: ${value}`)),
      take(3)
    );

    const shared$ = shareSource$.pipe(share());

    shared$.subscribe({
      next: value => addLog(`Share Subscriber 1: ${value}`),
      complete: () => addLog('Share Subscriber 1 completed')
    });

    shared$.subscribe({
      next: value => addLog(`Share Subscriber 2: ${value}`),
      complete: () => addLog('Share Subscriber 2 completed')
    });

    setSubscribers(2);
  };

  // Example 4: ShareReplay
  const runShareReplayExample = () => {
    addLog('=== ShareReplay Example ===');
    
    const replaySource$ = interval(1000).pipe(
      tap(value => addLog(`Replay source emitted: ${value}`)),
      take(4)
    );

    const replayPublished$ = replaySource$.pipe(
      shareReplay(2) // Keep last 2 values for new subscribers
    );

    // First subscriber
    replayPublished$.subscribe({
      next: value => addLog(`Replay Subscriber 1: ${value}`),
      complete: () => addLog('Replay Subscriber 1 completed')
    });

    // Second subscriber joins late but gets last 2 values
    setTimeout(() => {
      addLog('Late subscriber joining...');
      replayPublished$.subscribe({
        next: value => addLog(`Replay Subscriber 2 (late): ${value}`),
        complete: () => addLog('Replay Subscriber 2 completed')
      });
    }, 3500);

    setSubscribers(1);
  };

  // Example 5: Real-world API simulation
  const runApiSimulation = () => {
    addLog('=== API Simulation Example ===');
    
    const simulateApiCall = () => {
      return timer(2000).pipe(
        tap(() => addLog('API call executed')),
        tap(() => addLog('API Response received'))
      );
    };

    const apiCall$ = simulateApiCall().pipe(
      publish(),
      refCount()
    );

    // Multiple components requesting same data
    apiCall$.subscribe({
      next: () => addLog('Component A received API response'),
      complete: () => addLog('Component A completed')
    });

    apiCall$.subscribe({
      next: () => addLog('Component B received API response'),
      complete: () => addLog('Component B completed')
    });

    setSubscribers(2);
  };

  // Example 6: Error handling
  const runErrorHandling = () => {
    addLog('=== Error Handling Example ===');
    
    const errorSource$ = interval(1000).pipe(
      tap(value => {
        if (value === 2) {
          throw new Error('Simulated error');
        }
        addLog(`Error source emitted: ${value}`);
      }),
      take(5)
    );

    const errorPublished$ = errorSource$.pipe(
      publish(),
      refCount()
    );

    errorPublished$.subscribe({
      next: value => addLog(`Error Subscriber 1: ${value}`),
      error: err => addLog(`Error Subscriber 1 error: ${err.message}`),
      complete: () => addLog('Error Subscriber 1 completed')
    });

    errorPublished$.subscribe({
      next: value => addLog(`Error Subscriber 2: ${value}`),
      error: err => addLog(`Error Subscriber 2 error: ${err.message}`),
      complete: () => addLog('Error Subscriber 2 completed')
    });

    setSubscribers(2);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'monospace' }}>
      <h2>RxJS Publish Operator Examples</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <h3>Active Subscribers: {subscribers}</h3>
        <button onClick={runBasicPublish} style={{ margin: '5px' }}>
          Basic Publish
        </button>
        <button onClick={runManualConnect} style={{ margin: '5px' }}>
          Manual Connect
        </button>
        <button onClick={runShareExample} style={{ margin: '5px' }}>
          Share Operator
        </button>
        <button onClick={runShareReplayExample} style={{ margin: '5px' }}>
          ShareReplay
        </button>
        <button onClick={runApiSimulation} style={{ margin: '5px' }}>
          API Simulation
        </button>
        <button onClick={runErrorHandling} style={{ margin: '5px' }}>
          Error Handling
        </button>
        <button onClick={clearLogs} style={{ margin: '5px', backgroundColor: '#ff6b6b' }}>
          Clear Logs
        </button>
      </div>

      <div style={{ 
        border: '1px solid #ccc', 
        height: '400px', 
        overflow: 'auto', 
        padding: '10px',
        backgroundColor: '#f8f9fa',
        color: "black"
      }}>
        {logs.map((log, index) => (
          <div key={index} style={{ marginBottom: '2px' }}>
            {log}
          </div>
        ))}
      </div>

      <div style={{ marginTop: '20px' }}>
        <h3>Key Concepts:</h3>
        <ul>
          <li><strong>publish()</strong>: Makes cold observable hot by sharing execution</li>
          <li><strong>refCount()</strong>: Automatically connects when first subscriber joins</li>
          <li><strong>share()</strong>: Modern alternative to publish() + refCount()</li>
          <li><strong>shareReplay()</strong>: Shares execution and replays last N values</li>
          <li><strong>Cold vs Hot</strong>: Cold = separate execution per subscriber, Hot = shared execution</li>
        </ul>
      </div>
    </div>
  );
};

export default PublishComponent;
