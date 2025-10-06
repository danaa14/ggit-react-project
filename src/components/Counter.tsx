import {useState} from "react"

const Counter = () => {
    const [count, setCounter] = useState(0);
    const decrease = () => setCounter(count - 1);
    const increase = () => setCounter(count + 1);
    return(
        <div>
            {count === 0 ? (
                <div>
                    <button onClick={increase}>+</button>
                    <p>{count}</p>
                    <button onClick={decrease}>-</button>
                </div>

            ): (
                <div>
                    <h1>Counter is now: {count}</h1>
                    <button onClick={increase}>+</button>
                    <p>{count}</p>
                    <button onClick={decrease}>-</button>
                </div>
            ) }
        </div>
    )
        
}

export default Counter;