import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { Navigate, Outlet } from "react-router-dom";

const ProtectRoutes=()=>{
   const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
   const token=localStorage.getItem('token');
  
   return(
      ( (isAuthenticated && token )? <Outlet /> :<Navigate to="/" replace />)
    
)

   

}
export default ProtectRoutes;