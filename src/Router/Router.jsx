import * as ReactDOM from "react-dom/client";
import {createBrowserRouter} from "react-router-dom";
import Home from "../Home/Home";
import SignUp from "../pages/SignUp";
import Main from "../layouts/Main/Main";
import Login from "../pages/Login";
import FeaturedPlants from "../components/FeaturedPlants";
import Plants from "../pages/Plants";
import Secret from "./Secret";
import PrivateRoute from "./PrivateRoute";
import Dashboard from "../layouts/Dashboard/Dashboard";

import PlantCardDetails from "../components/PlantCardDetails";
import Cart from "../pages/Cart";
import AddPlant from "../layouts/Dashboard/Seller/AddPlant";
import MyOrders from "../layouts/Dashboard/Customer/MyOrders";
import BecomeASeller from "../layouts/Dashboard/Customer/BecomeASeller";

import SellerRoute from "./SellerRoute";
import Profile from "../layouts/Dashboard/Common/Profile";
import ManageUsers from "../layouts/Dashboard/Admin/ManageUsers";
import AdminMenu from "../layouts/Dashboard/Admin/AdminMenu";
import AdminRoute from "./AdminRoute";
import MyInventory from "../layouts/Dashboard/Seller/MyInventory";
import ManageOrders from "../layouts/Dashboard/Seller/ManageOrders";
import AdminStats from "../layouts/Dashboard/Admin/AdminStats";
import Stats from "../layouts/Dashboard/Common/Stats";
import UpdatePlant from "../layouts/Dashboard/Seller/UpdatePlant";
import Review from "../Home/Review";
import About from "../pages/About";
import PaymentHistory from "../layouts/Dashboard/Customer/PaymentHistory";









export const router = createBrowserRouter([
  {
    path:"/",
    element:<Main></Main>,
    children:[
      {
    path: "/",
    element: <Home></Home>,
  },
  {
    path:"/signUp",
    element:<SignUp></SignUp>
  },
  {
    path:"/login",
    element:<Login></Login>
  },
  {
    path:"/featuredPlants",
    element:<FeaturedPlants></FeaturedPlants>
  },
  {
    path:"/about",
    element:<About></About>
  },
  {
    path:"/plants",
    element:<Plants></Plants>
  },
  {
    path:"/reviews",
    element:<Review/>
  },
  {
    path:"/plant/:id",
    element:<PrivateRoute>
      <PlantCardDetails></PlantCardDetails>
    </PrivateRoute>,
    // loader:({params})=>fetch(`http://localhost:3000/plants/${params.id}`)

  },
  {
    path:"/secret",
    element:<PrivateRoute>
      <Secret></Secret>
    </PrivateRoute>
  }
  ,{
    path:"/cart",
    element:<Cart></Cart>
  },
  ]
  },
  {
    
    path:"dashboard",
    element:<Dashboard></Dashboard>,
    children:[
      {
        index:true,
        // path:"cart",
        element:<PrivateRoute>
          <Stats></Stats>
        </PrivateRoute>
      },
      {
        path:"addPlant",
        element:<PrivateRoute>
          <SellerRoute>
            <AddPlant></AddPlant>
          </SellerRoute>
        </PrivateRoute>
      },
     
      {
        path:"myOrder",
        element:<MyOrders></MyOrders>
      },
      {
        path:"customerPayment",
        element:<PaymentHistory></PaymentHistory>
      },
      // {
      //   path:"becomeSeller",
      //   element:<BecomeASeller></BecomeASeller>
      // }
     {
      path:"profile",
      element:<Profile></Profile>
     },
     {
      path:"manageUsers",
      element:<PrivateRoute>
        <AdminRoute>
          <ManageUsers></ManageUsers>
        </AdminRoute>
      </PrivateRoute>
     },
     {
      path:"myInventory",
      element:<PrivateRoute>
        <SellerRoute>
          <MyInventory></MyInventory>
        </SellerRoute>
      </PrivateRoute>
     },{
      path:"updatePlant/:id",
      element:<UpdatePlant></UpdatePlant>,
      // loader:({})=>fetch(`http://localhost:3000/${params.id}`)
     },
     {
      path:"manageOrders",
      element:<PrivateRoute>
        <SellerRoute>
          <ManageOrders></ManageOrders>
        </SellerRoute>
      </PrivateRoute>
     },
     {
      path:"admin-stats",
      element:<PrivateRoute>
        <AdminRoute>
          <AdminStats></AdminStats>
        </AdminRoute>
      </PrivateRoute>
     }

    ]
  }
]);