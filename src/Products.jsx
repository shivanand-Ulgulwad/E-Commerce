// // WeatherComponent.js
// import { useDispatch, useSelector } from "react-redux";
// import { addItem,removeItem, fetchProducts} from "./features/ProductsSlice";
// import { useEffect } from "react";

// const ProductsComponent = () => {
//   const dispatch = useDispatch();

//   const { data, status, error,items } = useSelector((state) => state.products);

//   const handleSearch = () => {
//     dispatch(fetchProducts());
//   };

//  useEffect(() => {

//   handleSearch();

//   }, [])

//   return (
//     <div style={{ fontFamily: "sans-serif", textAlign: "center" }}>

//       {status === "loading" && <p>Loading...</p>}
//       {status === "failed" && <p style={{ color: "red" }}>❌ {error}</p>}
//       {status === "succeeded" && (
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "space-around",
//             flexWrap: "wrap",
//           }}
//         >

//           {data.products.length && data.products.map((item) => {
//             return (
//               <div
//                 key={item.id}
//                 style={{
//                   border: "1px solid #ccc",
//                   borderRadius: "10px",
//                   margin: "10px",
//                   padding: "10px",
//                   width: "250px",
//                 }}
//               >
//                 <img
//                   src={item.images?.[0]}
//                   alt=""
//                   style={{
//                     width: "100%",
//                     height: "200px",
//                     objectFit: "cover",
//                     borderRadius: "8px",
//                   }}
//                 />
//                 <h1 className="font-bold">{item.title}</h1>
//                 <p>{item.category}</p>
//                 <p>Price: ${item.price}</p>
//                 <p>Rating: {item.rating}⭐</p>
//                 {
//                   items.find(cartItem=>cartItem.id === item.id)?  <button className="bg-red-500 px-2 py-1 rounded-md text-white shadow-md mt-2" onClick={()=>{dispatch(removeItem(item))}}>Remove From Cart</button>:  <button style={{borderRadius:'4px',
//                   backgroundColor:'#006989',color:"#eaebed",fontWeight:'bold',padding:'5px', border:'none',
//                   height:'35px ',width:'80%',fontSize:'15px'
//                   }} onClick={()=>{dispatch(addItem(item))} }>Add to Cart</button>
//                 }

//               </div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProductsComponent;
import { toast } from "react-toastify";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem, fetchProducts } from "./features/ProductsSlice";

const ProductsComponent = () => {
  const dispatch = useDispatch();
  const { data, status, error, items } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (status === "loading") {
    return (
      <p className="text-center mt-10 text-gray-500">Loading products...</p>
    );
  }

  if (status === "failed") {
    return <p className="text-center mt-10 text-red-500">❌ {error}</p>;
  }

  return (
    <div className="p-6 font-sans">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data?.products.map((product) => (
          <div
            key={product.id}
            className="bg-white  rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center p-4"
          >
            <img
              src={product.images?.[0]}
              alt={product.title}
              className="w-full h-48 object-cover rounded-lg mb-3"
            />

            <h2 className="font-semibold text-lg text-gray-800">
              {product.title}
            </h2>
            <p className="text-gray-500 text-sm">{product.category}</p>

            <div className="mt-2 text-gray-800 font-bold">
              Price: <span className="text-green-600">${product.price}</span>
            </div>

            <div className="mt-1 text-yellow-500 font-medium">
              Rating: {product.rating}⭐
            </div>

            {items.find((cartItem) => cartItem.id === product.id) ? (
              <button
                onClick={() => {
                  dispatch(removeItem(product));
                  toast.error(`Item removed from cart 🛒`, {
                    position: "bottom-left",
                  });
                }}
                className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition-colors duration-200 shadow-sm cursor-pointer"
              >
                Remove from Cart
              </button>
            ) : (
              <button
                onClick={() => {
                  dispatch(addItem(product));
                  toast.success(`Item added to cart! 🎉`, {
                    position: "bottom-left",
                  });
                }}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-sm cursor-pointer"
              >
                Add to Cart
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsComponent;
