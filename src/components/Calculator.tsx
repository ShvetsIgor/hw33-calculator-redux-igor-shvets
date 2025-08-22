import Display from "./Display.tsx";
import Keypad from "./Keypad.tsx";

const Calculator = () => {
    return (
        <div className="calculator">
            <Display />
            <Keypad />
        </div>
    );
};

export default Calculator;