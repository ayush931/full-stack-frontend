import { useState } from "react";

function Counter() {
    const [counter, setCounter] = useState(10)
    return (
        <>
            <div>{counter}</div>
            <button onClick={() => setCounter(counter+1)}>Increase by 1</button>
            <button>Decrease by 1</button>
            <button>Reset to 0</button>
        </>
    )
}

export default Counter