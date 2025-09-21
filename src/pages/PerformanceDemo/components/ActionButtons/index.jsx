import { memo } from "react";
import styles from "./ActionButtons.module.scss";

const ActionButtons = memo(({onIncrement, onReset}) => {
    console.log("Action Buttons");
    
    return <div>
        <button onClick={onIncrement}>Increment</button>
        <button onClick={onReset}>Reset</button>
    </div>
})
ActionButtons.displayName = "ActionButtons";

export default ActionButtons;
