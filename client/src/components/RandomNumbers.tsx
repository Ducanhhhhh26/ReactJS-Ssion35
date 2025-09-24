import { useAppDispatch, useAppSelector } from "../hooks/useCustomeRedux";
import { addRandomNumber, clearNumbers } from "../slices/randomNumbersSlice";

export default function RandomNumbers() {
    const { numbers } = useAppSelector((state) => state.randomNumbers);
    const dispatch = useAppDispatch();

    const handleAddRandomNumber = () => {
        dispatch(addRandomNumber());
    };

    return (
        <div>
            <h2>List number: [{numbers.join(',')}]</h2>
            <button onClick={handleAddRandomNumber}>
                Random number
            </button>
            <button style={{ marginLeft: '10px' }} onClick={() => dispatch(clearNumbers())}>Reset</button>
        </div >
    );
}