import Dashboard from "layouts/dashboard";
import OrderManagement from "layouts/order-management";
import ProductManagement from "layouts/product-management";
import BrandCategoryManagement from "layouts/brand-category-management";

import UserManagement from "layouts/user-management";

import CouponManagement from "pages/coupon-management";

import SignIn from "layouts/authentication/sign-in";
import SignUp from "layouts/authentication/sign-up";
import Logout from "layouts/authentication/logout";

import ProtectedRoute from "./components/ProtectedRoute";

import Icon from "@mui/material/Icon";

const routes = [
  // ================= DASHBOARD =================
  {
    type: "collapse",
    name: "Dashboard",
    key: "dashboard",
    icon: <Icon fontSize="small">dashboard</Icon>,
    route: "/dashboard",
    component: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },

  // ================= COUPON MANAGEMENT =================
  {
    type: "collapse",
    name: "Coupon Management",
    key: "coupon-management",
    icon: <Icon fontSize="small">local_offer</Icon>,
    route: "/coupon-management",
    component: (
      <ProtectedRoute>
        <CouponManagement />
      </ProtectedRoute>
    ),
  },

  // ================= PRODUCT SECTION TITLE =================
  {
    type: "title",
    title: "PRODUCT MANAGEMENT",
    key: "product-title",
  },

  // ================= PRODUCT MANAGEMENT =================
  {
    type: "collapse",
    name: "Product",
    key: "product-management",
    icon: <Icon fontSize="small">inventory_2</Icon>,
    route: "/product-management",
    component: (
      <ProtectedRoute>
        <ProductManagement />
      </ProtectedRoute>
    ),
  },

  // ================= BRAND & CATEGORY =================
  {
    type: "collapse",
    name: "Brand & Category",
    key: "brand-category-management",
    icon: <Icon fontSize="small">category</Icon>,
    route: "/brand-category-management",
    component: (
      <ProtectedRoute>
        <BrandCategoryManagement />
      </ProtectedRoute>
    ),
  },
  {
  type: "collapse",
  name: "Order Management",
  key: "order-management",
  icon: <i className="material-icons">shopping_cart</i>,
  route: "/order-management",
  component: <OrderManagement />,
},
  // ================= USER MANAGEMENT =================
  {
    type: "collapse",
    name: "User Management",
    key: "user-management",
    icon: <Icon fontSize="small">groups</Icon>,
    route: "/user-management",
    component: (
      <ProtectedRoute>
        <UserManagement />
      </ProtectedRoute>
    ),
  },

  // ================= LOGOUT =================
  {
    type: "collapse",
    name: "Logout",
    key: "logout",
    icon: <Icon fontSize="small">power_settings_new</Icon>,
    route: "/logout",
    component: <Logout />,
  },

  // ================= AUTH =================
  {
    type: "auth",
    name: "Sign In",
    key: "sign-in",
    route: "/authentication/sign-in",
    component: <SignIn />,
  },

  {
    type: "auth",
    name: "Sign Up",
    key: "sign-up",
    route: "/authentication/sign-up",
    component: <SignUp />,
  },
];

export default routes;