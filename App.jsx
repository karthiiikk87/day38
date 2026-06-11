import { useReducer, useRef, useEffect } from "react";

// Reducer function
function counterReducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return state + 1;
    case "DECREMENT":
      return state - 1;
    case "RESET":
      return 0;
    default:
      return state;
  }
}

// Load counter from localStorage
function getInitialCount() {
  const savedCount = localStorage.getItem("counter");
  return savedCount ? JSON.parse(savedCount) : 0;
}

function App() {
  const [count, dispatch] = useReducer(
    counterReducer,
    0,
    getInitialCount
  );

  const inputRef = useRef(null);

  // Save counter to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("counter", JSON.stringify(count));
  }, [count]);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
      }}
    >
      <h1>useReducer + useRef + localStorage Demo</h1>

      {/* Counter Section */}
      <h2>Counter: {count}</h2>

      <button onClick={() => dispatch({ type: "INCREMENT" })}>
        Increment
      </button>

      <button
        onClick={() => dispatch({ type: "DECREMENT" })}
        style={{ margin: "0 10px" }}
      >
        Decrement
      </button>

      <button onClick={() => dispatch({ type: "RESET" })}>
        Reset
      </button>

      <hr style={{ margin: "30px 0" }} />

      {/* useRef Section */}
      <h2>Focus Input Example</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Click the button to focus me"
        style={{
          padding: "8px",
          width: "250px",
          marginRight: "10px",
        }}
      />

      <button onClick={focusInput}>Focus</button>
    </div>
  );
}

export default App;