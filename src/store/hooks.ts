import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./index";

// Використовуйте ці хуки у вашому додатку замість звичайних `useDispatch` та `useSelector`
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
