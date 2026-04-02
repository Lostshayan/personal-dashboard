import React, { useState, useEffect } from 'react';

const ClockWidget = () => {
  // useState hook stores our current time.
  // 'time' holds the value, and 'setTime' is the function we use to update it.
  // We initialize it with the current date/time using new Date().
  const [time, setTime] = useState(new Date());

  // useEffect runs after the component is rendered on the screen.
  // We use it here to start a timer that updates the 'time' state every second.
  useEffect(() => {
    // setInterval runs the given function repeatedly at a set interval (1000 milliseconds = 1 second)
    const timerId = setInterval(() => {
      setTime(new Date()); // Update the time to the new current time
    }, 1000);

    // This return function is the "cleanup" function. 
    // It runs when the component is removed from the screen so we don't leave timers running in the background.
    return () => clearInterval(timerId);
  }, []); // The empty array [] means this effect only runs ONCE when the component first loads.

  // Format the time securely so it looks nice (e.g., 10:45 AM)
  const timeString = time.toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
  
  // Format the date (e.g., Monday, October 2)
  const dateString = time.toLocaleDateString([], { 
    weekday: 'long', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-slate-800/50 backdrop-blur-md rounded-2xl border border-slate-700/50 shadow-xl transition-transform hover:scale-[1.02]">
      <h1 className="text-6xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-2">
        {timeString}
      </h1>
      <p className="text-slate-400 text-lg font-medium">{dateString}</p>
    </div>
  );
};

export default ClockWidget;
