import {useAppSelector} from "../redux/hooks.ts";

const Display = () => {

    const currentInput = useAppSelector(state => state.currentInput);
    const result = useAppSelector(state => state.result);

    return (
        <div className={'display'}>
            {currentInput || result}
        </div>
    );
};

export default Display;