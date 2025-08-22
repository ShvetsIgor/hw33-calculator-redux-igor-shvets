import { useAppDispatch } from "../redux/hooks.ts";

const Keypad = () => {
    const dispatch = useAppDispatch();

    const handleDigit = (digit: string) => {
        dispatch({ type: "ENTER_DIGIT", payload: digit });
    };

    const handleOperator = (op: string) => {
        dispatch({ type: "SET_OPERATOR", payload: op });
    };

    return (
        <div className="keypad">

            <button className="clear" onClick={() => dispatch({ type: "CLEAR" })}>C</button>
            <button onClick={() => handleDigit("7")}>7</button>
            <button onClick={() => handleDigit("8")}>8</button>
            <button onClick={() => handleDigit("9")}>9</button>
            <button className="operator" onClick={() => handleOperator("/")}>÷</button>

            <button onClick={() => handleDigit("4")}>4</button>
            <button onClick={() => handleDigit("5")}>5</button>
            <button onClick={() => handleDigit("6")}>6</button>
            <button className="operator" onClick={() => handleOperator("*")}>×</button>

            <button onClick={() => handleDigit("1")}>1</button>
            <button onClick={() => handleDigit("2")}>2</button>
            <button onClick={() => handleDigit("3")}>3</button>
            <button className="operator" onClick={() => handleOperator("-")}>-</button>

            <button className="zero" onClick={() => handleDigit("0")}>0</button>
            <button className="operator plus" onClick={() => handleOperator("+")}>+</button>
            <button className="equal" onClick={() => dispatch({ type: "CALCULATE" })}>=</button>
        </div>
    );
};

export default Keypad;