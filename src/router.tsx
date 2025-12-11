import { createBrowserRouter } from "react-router-dom";
import LoginPage from "./pages/Login";
import HomePage from "./pages/HomePage";
import RegisteredPage from "./pages/RegisteredPage";

const router = createBrowserRouter([
  {
    path: '/dashboard',
    element: <HomePage />
  },
  {
    path: 'dashboard/auth/login',
    element:<LoginPage />,
  },
  {
    path:'dashboard/auth/register',
    element:<RegisteredPage/>,
  }
]);

export default router;