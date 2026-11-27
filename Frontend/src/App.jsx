import { BrowserRouter, Routes, Route } from "react-router-dom";

import UsersLayout from "./Components/Layout/UsersLayout";
import AdminContactMessages from "./pages/AdminContactMessages";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import CollectionPage from "./pages/CollectionPage";

import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import Features from "./pages/Features";

import ProductDetails from "./Components/Products/ProductDetails";
import CheckOut from "./Components/Cart/CheckOut";

import OrderConfirmationPage from "./pages/OrderConfirmationPage";
import OrderDetailsPage from "./pages/OrderDetailsPage";
import MyOrdersPage from "./pages/MyOrdersPage";

import AdminLayout from "./Components/Admin/AdminLayout";
import AdminHomePage from "./pages/AdminHomePage";
import UserManagement from "./Components/Admin/UserManagement";
import ProductManagment from "./Components/Admin/productManagment";
import EditProductPage from "./Components/Admin/EditProductPage";
import OrderManagement from "./Components/Admin/OrderManagement";
import CreateNewProduct from "./Components/Admin/createNewProduct";

import { Provider } from "react-redux";
import store from "./redux/store";

import ProtectedRoute from "./Components/Common/ProtectedRoute";

import { Toaster } from "sonner";
import FinancialAnalytics from "./Components/Admin/FinancialAnalytics";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_normalizeFormMethod: true,
        }}
      >
        <Toaster position="top-right" />

        <Routes>
          {/* User Routes */}
          <Route path="/" element={<UsersLayout />}>
            <Route index element={<Home />} />

            <Route path="login" element={<Login />} />

            <Route path="register" element={<Register />} />

            <Route path="profile" element={<Profile />} />

            <Route
              path="collections/:collection"
              element={<CollectionPage />}
            />

            <Route path="product/:id" element={<ProductDetails />} />

            <Route path="checkout" element={<CheckOut />} />

            <Route
              path="order-confirmation"
              element={<OrderConfirmationPage />}
            />

            <Route path="order/:id" element={<OrderDetailsPage />} />

            <Route path="my-orders" element={<MyOrdersPage />} />

            {/* Informational Pages */}
            <Route path="about-us" element={<AboutUs />} />

            <Route path="contact-us" element={<ContactUs />} />

            <Route path="features" element={<Features />} />
          </Route>

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminHomePage />} />

            <Route path="users" element={<UserManagement />} />

            <Route path="products" element={<ProductManagment />} />

            <Route path="products/new" element={<CreateNewProduct />} />

            <Route path="products/:id/edit" element={<EditProductPage />} />

            <Route path="orders" element={<OrderManagement />} />
            <Route
              path="financial-analytics"
              element={<FinancialAnalytics/>}
            />
            <Route path="contact-messages" element={<AdminContactMessages />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
