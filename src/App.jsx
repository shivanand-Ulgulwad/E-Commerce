import "./App.css";

import { Link, Route, Routes } from "react-router-dom";
import Header from "./Header";
import ProductsComponent from "./Products";
import Cart from "./Cart";
import { ToastContainer } from "react-toastify";
function App() {
  return (
    <>
   
    <Header />
   
      <ToastContainer 
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
        />

      <Routes>
        <Route path="/" element={<ProductsComponent/>}/>
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;
