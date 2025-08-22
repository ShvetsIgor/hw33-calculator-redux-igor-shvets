import {createStore} from "redux";
import {calculatorReducer} from "./calculatorReducer.ts";


export const store = createStore(calculatorReducer);

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;