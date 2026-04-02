import React, { useState } from 'react';
import ClockWidget from './components/ClockWidget';
import WeatherWidget from './components/WeatherWidget';
import TodoListWidget from './components/TodoListWidget';

function App() {
  // Store the mouse coordinates
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Update the coordinates whenever the mouse moves over the main container
  const handleMouseMove = (e) => {
    // e.clientX and e.clientY give us the position of the mouse on the screen
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    // The main container. 
    // We add onMouseMove here to track the cursor across the entire screen.
    // 'relative' and 'overflow-hidden' ensure the glow effect doesn't break out of the screen boundaries.
    <div 
      className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 relative overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      
      {/* Background glow effect that follows the cursor */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          // This creates a radial gradient (a circle of color) centered exactly where the mouse is.
          // It fades from a subtle blue to transparent to create a soft spotlight/glow effect.
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(56, 189, 248, 0.15), transparent 80%)`
        }}
      />

      {/* A container to hold our widgets in a nice grid. 
          z-10 ensures these widgets sit "on top" of the background glow. */}
      <div className="z-10 w-full max-w-4xl flex flex-col items-center space-y-8">
        
        {/* Top layer: Clock and Weather side by side on big screens, stacked on small screens */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 w-full">
          <ClockWidget />
          <WeatherWidget />
        </div>

        {/* Bottom layer: The Todo List */}
        <div className="w-full flex justify-center">
          <TodoListWidget />
        </div>

      </div>

      {/* A tiny footer just for style */}
      <div className="z-10 absolute bottom-4 text-slate-500 text-sm">
        Personal Dashboard Built with React & Tailwind
      </div>
    </div>
  );
}

export default App;
