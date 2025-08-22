export type CalculateState = {
    currentInput: string;
    result: number;
    operation: string | null
}

export type CalculateAction = {
    type: string;
    payload?: string;
}

const initialState: CalculateState = {result: 0, currentInput: '', operation: null};

export const calculatorReducer = (state: CalculateState = initialState, action: CalculateAction): CalculateState => {

    switch (action.type) {
        case 'ENTER_DIGIT': {
            return {...state, currentInput: state.currentInput + (action.payload ?? "")};
        }
        case 'SET_OPERATOR': {
            return {...state, currentInput: "", result: Number(state.currentInput), operation: action.payload ?? null};
        }
        case 'CALCULATE': {
            if (!state.operation) {
                return state;
            }
            const current = Number(state.currentInput);
            let newResult = state.result;

            switch (state.operation) {
                case "+":
                    newResult += current;
                    break;
                case "-":
                    newResult -= current;
                    break;
                case "*":
                    newResult *= current;
                    break;
                case "/":
                    newResult /= current;
                    break;
                default:
                    break;
            }

            return {
                result: newResult,
                currentInput: "",
                operation: null,
            }
        }

        case 'CLEAR': {
            return initialState;
        }

        default: {
            return state;
        }
    }
}
