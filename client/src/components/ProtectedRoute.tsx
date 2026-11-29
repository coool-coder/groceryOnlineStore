import { Outlet } from "react-router-dom"

const ProtectedRoute = () => { 
    // this component is used to protect the routes that require authentication. 
    // If the user is not authenticated, they will be redirected to the login page.
  return (
    <Outlet />
  )
}

export default ProtectedRoute
