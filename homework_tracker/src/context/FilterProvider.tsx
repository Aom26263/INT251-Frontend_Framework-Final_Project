import { useReducer, type ReactNode } from "react";
import { FilterContext, filterReducer, initialFilter } from "./filterContext";

export default function FilterProvider({ children }: { children: ReactNode }) {
  const [filter, dispatch] = useReducer(filterReducer, initialFilter);
  return <FilterContext value={{ filter, dispatch }}>{children}</FilterContext>;
}
