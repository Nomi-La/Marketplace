import { Outlet } from "react-router";
import MainHeader from "../components/Headers/MainHeader";

export default function GeneralLayout() {
  return (
    <>
      <MainHeader />
      <Outlet />
    </>
  );
}
