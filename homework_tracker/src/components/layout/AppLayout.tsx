import { Outlet } from "react-router";
import FilterProvider from "../../context/FilterProvider";
import AppHeader from "./AppHeader";

export default function AppLayout() {
  return (
    <FilterProvider>
      <div className="app-shell">
        <AppHeader />
        <main className="app-main">
          <Outlet />
        </main>
      </div>
    </FilterProvider>
  );
}
