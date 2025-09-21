import { memo } from "react";

const CounterDisplay = memo(({ count }) => {
  console.log("Counter Display");

  return (
    <div>
      <h1>{count}</h1>
    </div>
  );
});
CounterDisplay.displayName = "CounterDisplay";

export default CounterDisplay;
