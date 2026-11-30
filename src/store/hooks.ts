import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import type { RootState } from "../types";

export const useAppDispatch = () => useDispatch();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
