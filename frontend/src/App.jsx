import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Product from "./pages/Product";
import Contact from "./pages/Contact";
import About from "./pages/About";
import { Routes, Route } from "react-router-dom";
import UsersData from "./pages/UsersData";
import UserProfile from "./pages/UserProfile";
import Forget from "./pages/Forget";
import Category from "./pages/Category";
import ProductDetail from "./pages/ProductDetail";

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={`container-fluid ${theme === "light" ? "light-theme" : "dark-theme"
        }`}
    >
      <Header />

      <div className="all-hooksBox">
        <Routes>

          <Route path="/" element={<Home title="Home" />} />
          <Route path="/about" element={<About title="About" />} />
          <Route path="/contact" element={<Contact title="Contact" />} />
          <Route path="/category" element={<Category title="Shop By Category" />} />
          <Route path="/products/category/:slug" element={<Product />} />

          <Route path="/product" element={<Product title="Product" />} />
          {/* <Route path="/products/:categorySlug/:productSlug/:brandName/:productId" element={<ProductDetail title="Product Detail" />} /> */}
          <Route
            path="/products/:categorySlug/:productSlug/:brandName/:id"
            element={<ProductDetail />}
          />



          <Route path="/register" element={<Register title="Sign Up" />} />
          <Route path="/login" element={<Login title="Login" />} />
          <Route path="/dashboard" element={<Dashboard title="Dashboard" />} />
          <Route path="/user-profile" element={<UserProfile title="Edit Profile" />} />
          <Route path="/user-forget" element={<Forget title="Forget Password" />} />




          <Route path="/admin/user-list" element={<UsersData title="All Users" />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
