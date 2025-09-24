import { decrease, increase, reset } from "../slices/couterSlice";
import { useAppDispatch, useAppSelector } from "../hooks/useCustomeRedux";

export default function Counter() {
    const { value } = useAppSelector((state) => state.counter);
    const dispatch = useAppDispatch();

    const handelIncrease = () => {
        dispatch(increase());
    };

    return (
        <div>
            <h1>Counter: {value}</h1>
            <button onClick={handelIncrease}>Increment </button>
            <button style={{ marginLeft: "10px" }} onClick={() => dispatch(decrease())}>Decrement </button>
            <button onClick={() => dispatch(reset())} style={{ marginLeft: "10px" }}>Reset </button>

        </div>
    )
}
