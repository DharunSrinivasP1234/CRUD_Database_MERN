import AddUser from "./addUser/addUser";
import "./App.css";
import User from "./gerUser/user";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import ViewUser from "./viewUser/viewuser";
import Updateuser from "./updateUser/updateuser";

const router = createBrowserRouter([
  {
    path: "/",
    element: <User />,
  },
  {
    path: "/add",
    element: <AddUser />,
  },
   {
    path: "/view/:id",
    element: <ViewUser />,
  },
  {
    path: "/update/:id",
    element: <Updateuser />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
