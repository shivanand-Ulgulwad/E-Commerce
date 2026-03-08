import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "./features/ProductsSlice";

const Cart = () => {
  const { items } = useSelector((state) => state.products);
  const dispatch = useDispatch();

  const totalPrice = items
    .reduce(
      (sum, item) => sum + (Number(item.price) || 0) * (item.quantity || 1),
      0,
    )
    .toFixed(2);

  return (
    <div className="p-6">
      <h1 className="text-center font-bold text-2xl mb-6">🛒 Cart Items</h1>

      {items.length === 0 ? (
        <h2 className="text-center text-lg mt-10 text-gray-600">
          Your cart is empty 😔
        </h2>
      ) : (
        <>
          <div className="flex flex-wrap justify-around items-center">
            {items.map((item) => (
              <div
                key={item.id}
                className="border border-gray-300 rounded-xl m-3 p-4 w-64 text-center shadow-md hover:shadow-lg transition-shadow duration-200 "
              >
                <img
                  src={item.images?.[0]}
                  alt={item.title}
                  className="w-full h-52 object-cover rounded-lg"
                />

                <h3 className="font-bold text-lg mt-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.category}</p>
                <p className="text-gray-800 font-semibold mt-1">
                  Price: <span className="text-green-600">${item.price}</span>
                </p>
                <p className="text-yellow-500 mt-1">Rating: {item.rating}⭐</p>

                <div className="flex items-center justify-around mt-2">
                  {item.quantity == 1 ? (
                    <span></span>
                  ) : (
                    <button
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            quantity: item.quantity - 1,
                          }),
                        )
                      }
                      className="bg-gray-300 px-2 py-1 rounded-md hover:bg-gray-400"
                    >
                      −
                    </button>
                  )}

                  <input
                    type="number"
                    min={1}
                    value={item.quantity ?? 1}
                    onChange={(e) =>
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: Number(e.target.value),
                        }),
                      )
                    }
                    className="w-16 text-center border rounded-md h-8"
                  />

                  <button
                    onClick={() =>
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: item.quantity + 1,
                        }),
                      )
                    }
                    className="bg-gray-300 px-2 py-1 rounded-md hover:bg-gray-400"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => {
                    dispatch(removeItem(item));
                    toast.error(`Item removed from cart 🛒`, {
                      position: "bottom-left",
                    });
                  }}
                  className="mt-3 bg-red-500 text-white font-semibold py-1.5 px-3 rounded-md hover:bg-red-600 transition-colors duration-200 shadow-sm cursor-pointer ml-2"
                >
                  Remove from Cart
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-10 border-t border-gray-300 pt-6">
            <h2 className="text-xl font-bold">
              Total Price: 💰{" "}
              <span className="text-green-600">${totalPrice}</span>
            </h2>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
