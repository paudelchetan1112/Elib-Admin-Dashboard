import { createBrowserRouter } from "react-router-dom";
import LoginPage from "./pages/Login";
import HomePage from "./pages/HomePage";
import RegisteredPage from "./pages/RegisteredPage";

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />
  },
  {
    path: '/login',
    element:<LoginPage />,
  },
  {
    path:'/register',
    element:<RegisteredPage/>,
  }
]);

export default router;