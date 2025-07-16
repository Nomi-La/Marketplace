import { Outlet } from "react-router";

export default function GeneralLayout() {
  return (
    <>
      <div className="general-outlet">
        <Outlet />
      </div>
    </>
  );
}
