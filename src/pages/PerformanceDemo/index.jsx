import { useCallback, useEffect, useMemo, useState } from "react";
import styles from "./PerformanceDemo.module.scss";
import CounterDisplay from "./components/CounterDisplay";
import ActionButtons from "./components/ActionButtons";
import ExpensiveChild from "./components/ExpensiveChild";

export default function PerformanceDemo() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState(null);
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setItems(data));
  }, []);

  const handleIncrement = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  const handleReset = useCallback(() => {
    setCount(0);
  }, []);

  const handleChangeName = () => {
    if (!items) return null;
    const random = Math.floor(Math.random() * items.length);
    const randomName = items?.[random]?.name;
    setName(randomName);
  };

  // Tính toán nặng: tìm item có tên dài nhất
  const expensiveCalculation = useMemo(() => {
    console.log("Calculating longest name...");
    let longest = "";
    items.forEach((item) => {
      // Thêm delay giả lập tính toán nặng
      for (let i = 0; i < 100000; i++) {
        if (item.name.length > longest.length) {
          longest = item.name;
        }
      }
    });
    return longest;
  }, [items]);

  const handleAddItem = () => {
    setItems([
      ...items,
      {
        name: `Name ${items.length + 1}`,
        id: `${items.length + 1}`,
      },
    ]);
  };

  return (
    <div className={styles.performance}>
      <div className={styles.content}>
        <div className={styles.listBtn}>
          <button className={styles.countBtn} onClick={handleIncrement}>
            Increment Count
          </button>
          <button className={styles.nameBtn} onClick={handleChangeName}>
            Change Name
          </button>
          <button className={styles.itemBtn} onClick={handleAddItem}>
            Add Item
          </button>
        </div>
        <div>
          <CounterDisplay count={count} />
          <ActionButtons onIncrement={handleIncrement} onReset={handleReset} />
        </div>
      </div>
      <div className={styles.itemContainer}>
        <div className={styles.item}>
          <span>Name:</span>
          <h2>{name || items?.[0]?.name}</h2>
        </div>

        <div className={styles.item}>
          <span>Most Length Name:</span>
          <h2>{expensiveCalculation}</h2>
        </div>

        {items && <ExpensiveChild items={items} />}
      </div>
    </div>
  );
}
