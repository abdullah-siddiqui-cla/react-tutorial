import { useState, useRef } from "react";

export default function UseRefDemo() {
  const [count, setCount] = useState(0);

  // useRef to store a mutable value (doesn't cause re-render when changed)
  const renderCount = useRef(0);

  // useRef to access DOM element
  const inputRef = useRef(null);

  // useRef to store previous value
  const previousCount = useRef(0);

  // Increment render count on every render
  renderCount.current = renderCount.current + 1;

  const handleIncrement = () => {
    previousCount.current = count; // Store old value before updating
    setCount(count + 1);
  };

  const focusInput = () => {
    // Access DOM element directly
    inputRef.current.focus();
  };

  return (
    <div className="p-8 max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold mb-4">useRef Demo</h1>

      {/* Demo 1: Count renders without causing re-render */}
      <div className="p-4 border rounded-lg bg-blue-50">
        <h2 className="font-semibold text-lg mb-2">
          1. Tracking Renders (No Re-render)
        </h2>
        <p className="text-sm text-gray-600 mb-2">
          renderCount.current doesn't trigger re-renders when updated
        </p>
        <p className="text-2xl font-bold">
          Render Count: {renderCount.current}
        </p>
        <button
          onClick={() => setCount(count + 1)}
          className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Force Re-render
        </button>
      </div>

      {/* Demo 2: Storing previous value */}
      <div className="p-4 border rounded-lg bg-green-50">
        <h2 className="font-semibold text-lg mb-2">
          2. Storing Previous Value
        </h2>
        <p className="text-sm text-gray-600 mb-2">
          useRef remembers the previous state value
        </p>
        <p className="text-xl">
          Current Count: <span className="font-bold">{count}</span>
        </p>
        <p className="text-xl">
          Previous Count:{" "}
          <span className="font-bold">{previousCount.current}</span>
        </p>
        <button
          onClick={handleIncrement}
          className="mt-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Increment
        </button>
      </div>

      {/* Demo 3: DOM element reference */}
      <div className="p-4 border rounded-lg bg-purple-50">
        <h2 className="font-semibold text-lg mb-2">
          3. Accessing DOM Elements
        </h2>
        <p className="text-sm text-gray-600 mb-2">
          useRef can reference and manipulate DOM elements directly
        </p>
        <input
          ref={inputRef}
          type="text"
          placeholder="Click the button to focus me!"
          className="w-full px-4 py-2 border rounded mb-2"
        />
        <button
          onClick={focusInput}
          className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
        >
          Focus Input
        </button>
      </div>

      {/* Key Differences */}
      <div className="p-4 border-2 border-gray-300 rounded-lg bg-yellow-50">
        <h2 className="font-semibold text-lg mb-2">📝 Key Points:</h2>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>
            <strong>useState:</strong> Triggers re-render when updated
          </li>
          <li>
            <strong>useRef:</strong> Does NOT trigger re-render when .current
            changes
          </li>
          <li>
            <strong>useRef value persists</strong> across re-renders
          </li>
          <li>
            <strong>Common uses:</strong> DOM access, storing timers, tracking
            previous values
          </li>
        </ul>
      </div>
    </div>
  );
}
