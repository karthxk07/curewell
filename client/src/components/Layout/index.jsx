import { Outlet } from "react-router"
import Topbar from "../Topbar"


const Layout = () => {


  return (
    <>
      <Topbar />
      <Outlet />
    </>
  )
}


export default Layout 
