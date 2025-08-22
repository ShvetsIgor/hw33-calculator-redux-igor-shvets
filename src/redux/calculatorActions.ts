import type {CalculateAction} from "./calculatorReducer.ts";

export const enterDigit = (digit: string): CalculateAction => ({
    type: "ENTER_DIGIT",
    payload: digit
})

export const setOperator = (operator: string): CalculateAction => ({
    type: "SET_OPERATOR",
    payload: operator
})

export const calculate = (): CalculateAction => ({
    type: "CALCULATE"
})

export const clear = (): CalculateAction => ({
    type: "CLEAR"
})