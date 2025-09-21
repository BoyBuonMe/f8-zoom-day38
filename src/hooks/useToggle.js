import { useState } from "react";

function useToggle(initialValue) {
    const [show, setShow] = useState(initialValue)
    const toggle = () => {
        setShow(!show);
    }

    return [show, toggle, setShow]
}

export default useToggle;