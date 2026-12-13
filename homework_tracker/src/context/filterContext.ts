import { createContext, useContext, type Dispatch } from "react";
import type { TaskStatusKind } from "../types/task";

export interface FilterState {
  subject: string;
  status: TaskStatusKind | "pending" | "";
}

export type FilterAction =
  | { type: "set-subject"; subject: FilterState["subject"] }
  | { type: "set-status"; status: FilterState["status"] }
  | { type: "reset" };

export const initialFilter: FilterState = { subject: "", status: "" };

export function filterReducer(state: FilterState, action: FilterAction): FilterState {
  switch (action.type) {
    case "set-subject":
      return { ...state, subject: action.subject };
    case "set-status":
      return { ...state, status: action.status };
    case "reset":
      return initialFilter;
  }
}

interface FilterContextValue {
  filter: FilterState;
  dispatch: Dispatch<FilterAction>;
}

export const FilterContext = createContext<FilterContextValue | null>(null);

export function useFilter() {
  const value = useContext(FilterContext);
  if (!value) throw new Error("useFilter must be used inside <FilterProvider>");
  return value;
}
