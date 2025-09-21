import { useCallback, useEffect, useRef, useState } from "react";
import CustomInput from "../../components/CustomInput";
import styles from "./FocusDemo.module.scss";

export default function FocusDemo() {
  const inputRef1 = useRef([]);
  const inputRef2 = useRef([]);

  const [value1, setValue1] = useState("");
  const [value2, setValue2] = useState("");

  const [getValue, setGetValue] = useState([]);

  //   const [getValue1, setGetValue1] = useState("");
  //   const [getValue2, setGetValue2] = useState("");

  const handleClear = () => {
    if (!value1 && !value2) return null;
    setValue1("");
    setValue2("");
  };

//   useEffect(() => {
//     const va1 = inputRef1.current.getValue();
//     const va2 = inputRef2.current.getValue();
//     setGetValue([va1, va2]);
//     // setGetValue([value1, value2]);
//   }, [value1, value2]);

  const handleGetValue = () => {
    const va1 = inputRef1.current.getValue();
    const va2 = inputRef2.current.getValue();
    const vaList = [va1, va2];
    const items = vaList.filter(item => item !== "")
    setGetValue(items);
  }
  
  //   const handleGetValue = () => {
  //     const val1 = inputRef1.current.getValue();
  //     setGetValue1(val1);
  //     const val2 = inputRef2.current.getValue();
  //     setGetValue2(val2);
  //     console.log(getValue1, getValue2);
  //   }

  return (
    <div className={styles.wrapper}>
      <div className={styles.inputForm}>
        <CustomInput
          ref={inputRef1}
          label={"Input 1"}
          placeholder={"Lú luôn rồi"}
          className={styles.input}
          onChange={(e) => setValue1(e.target.value)}
          value={value1}
        />
        <CustomInput
          ref={inputRef2}
          label={"Input 2"}
          placeholder={"Ngáo thật rồi"}
          className={styles.input}
          onChange={(e) => setValue2(e.target.value)}
          value={value2}
        />
      </div>

      <div className={styles.action}>
        <button onClick={() => inputRef1.current.focus()}>Focus Input 1</button>
        <button onClick={() => inputRef2.current.focus()}>Focus Input 2</button>
        <button onClick={handleClear}>Clear Both</button>
        <button onClick={handleGetValue}>Get Values</button>
      </div>

      <ul className={styles.renderValue}>
        {getValue && getValue.map((value, index) => (
            <li key={index}>{value}</li>
        ))}
      </ul>
    </div>
  );
}
