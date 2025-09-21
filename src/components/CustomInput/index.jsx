import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import styles from "./CustomInput.module.scss";

const CustomInput = forwardRef(
  ({ label, placeholder, value, ...props }, ref) => {
    const inputRef = useRef(null);

    useImperativeHandle(
      ref,
      () => {
        return {
            focus() {
                inputRef.current.focus();
            },
            blur() {
                inputRef.current.blur();
            },
            getValue() {
                return inputRef.current.value;
            }
        }
      },
      []
    );

    return (
      <div className={styles.form}>
        <span>{label}</span>
        <input type="text" {...props} ref={inputRef} placeholder={placeholder} value={value} />
      </div>
    );
  }
);
CustomInput.displayName = "CustomInput";

export default CustomInput;
