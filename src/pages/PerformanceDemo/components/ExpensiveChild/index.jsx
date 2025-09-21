import { memo, useEffect } from "react";
import styles from "./ExpensiveChild.module.scss";

const ExpensiveChild = memo(({items}) => {
    
    return <div className={styles.list}>
        {items && items.map((item) => (
            <div className={styles.item} key={item.id}>{item.id}. {item.name}</div>
        ))}
    </div>
})
ExpensiveChild.displayName = "ExpensiveChild";

export default ExpensiveChild;