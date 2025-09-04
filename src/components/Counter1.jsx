import { useReducer, useState } from "react"
import { counterReducer, intitalState } from "../counterReducer"

const Counter1 = () => {
    const [state, dispatch] = useReducer(counterReducer, intitalState);
    const [inputValue, setInputValue] = useState(0);
    const handleIncrement = () => dispatch({type: "increment"})
    const handleDecrement = () => dispatch({type: "decrement"})
    const handleIncrementByAmount = () =>{
        dispatch({type: "IncrementByAmount", payload: Number(inputValue)})
        setInputValue(0);
    }
    const handleDecrementByAmount = () =>{
        dispatch({type: "DecrementByAmount", payload: Number(inputValue)})
        setInputValue(0);
    }
  return (
    <div>
        <h2>Count: {state.count}</h2>
        <button onClick={handleIncrement}>Increment</button>
        <button onClick={handleDecrement}>Decrement</button>
        <div>
            <input type="number" value={inputValue} onChange={e => setInputValue(e.target.value)}/>
            <button onClick={handleIncrementByAmount}>Add</button>
            <button onClick={handleDecrementByAmount}>Subtract</button>
        </div>
    </div>
  )
}

export default Counter1