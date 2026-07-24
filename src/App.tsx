import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import About from "./pages/About";
import { AuthProvider } from "./context/authProvider";
import Login from "./pages/Login";
import PrivateRoute from "./lib/PrivateRoute";
import Dashboard from "./pages/Dashboard"; // 1. Import Dashboard

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } />
            <Route path="/cart" element={<Cart />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} /> 
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}