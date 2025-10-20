import React, { useEffect, useState } from "react";
import { Observable } from "rxjs";

const ArcRx = () => {
  const [agents, setAgents] = useState<Observable<string>>();
  const [agentName, setAgentName] = useState<string>("");

  useEffect(() => {
    const observer: Observable<string> = new Observable((observer) => {
      try {
        observer.next("Agent 1");

        setTimeout(() => {
          observer.next("Agent 2");
        }, 3000)

        setTimeout(() => {
          observer.next("Agent 3");
        }, 6000)

        
        
        // observer.complete();
      } catch (error) {
        observer.error(error);
      }
    });

    setAgents(observer);

    observer?.subscribe((data) => {
      console.log("data", data);
      setAgentName(data);
    });

  }, []);
  

  return (
    <div>
      <h1>Arc Rx</h1>

      <h2>{agentName}</h2>
    </div>
  );
};

export default ArcRx;
