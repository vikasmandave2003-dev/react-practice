import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import {
  clearCart,
  decreaseQty,
  increaseQty,
  removeFromCart,
} from "../Redux/Action/CartAction";

export default function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const mrpTotal = cartItems.reduce(
    (sum, item) =>
      sum + (Number(item.oldPrice) || Number(item.price)) * item.quantity,
    0,
  );
  const subTotal = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0,
  );
  const totalDiscount = Math.max(0, mrpTotal - subTotal);

  const handleRemove = (item) => {
    dispatch(removeFromCart(item.id));
  };

  const handleClearCart = async () => {
    const result = await Swal.fire({
      title: "Clear Cart?",
      text: "Are you sure you want to remove all items from your cart?",
      icon: "warning",
      iconColor: "#DC2626",
      width: "320px",
      padding: "1rem",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, clear it",
      cancelButtonText: "Cancel",
      customClass: {
        popup: "!max-w-[90vw] !rounded-2xl",
        title: "!text-base sm:!text-xl",
        htmlContainer: "!text-sm",
        confirmButton: "!text-sm !px-3 !py-2",
        cancelButton: "!text-sm !px-3 !py-2",
      },
    });

    if (result.isConfirmed) {
      dispatch(clearCart());
      Swal.fire({
        icon: "success",
        title: "Cart Cleared",
        timer: 1200,
        showConfirmButton: false,
        width: "320px",
        padding: "1rem",
        customClass: {
          popup: "!max-w-[90vw] !rounded-2xl",
          title: "!text-base sm:!text-xl",
        },
      });
    }
  };

  const handleCheckout = async () => {
    const result = await Swal.fire({
      title: "Proceed to Checkout?",
      text: `Total amount: ₹${subTotal.toLocaleString("en-IN")}. Do you want to place this order?`,
      icon: "question",
      iconColor: "#7c3aed",
      width: "320px",
      padding: "1rem",
      showCancelButton: true,
      confirmButtonColor: "#7c3aed",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes",
      cancelButtonText: "No",
      customClass: {
        popup: "!max-w-[90vw] !rounded-2xl",
        title: "!text-base sm:!text-xl",
        htmlContainer: "!text-sm",
        confirmButton: "!text-sm !px-3 !py-2",
        cancelButton: "!text-sm !px-3 !py-2",
      },
    });

    if (result.isConfirmed) {
      dispatch(clearCart());
      Swal.fire({
        icon: "success",
        title: "Order Placed!",
        text: `Thank you for shopping! Total amount: ₹${subTotal.toLocaleString("en-IN")}`,
        confirmButtonColor: "#7c3aed",
        width: "320px",
        padding: "1rem",
        customClass: {
          popup: "!max-w-[90vw] !rounded-2xl",
          title: "!text-base sm:!text-xl",
          htmlContainer: "!text-sm",
          confirmButton: "!text-sm !px-3 !py-2",
        },
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF4FD] pt-32 px-5 sm:px-8 pb-20">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <span className="inline-block bg-purple-100 text-purple-700 border border-purple-200 px-4 py-1.5 rounded-full text-xs font-bold mb-3">
              🛒 SHOPPING CART
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              Your{" "}
              <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                Cart
              </span>
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
            </p>
          </div>
          {cartItems.length > 0 && (
            <div className="flex flex-wrap gap-3">
              <Link
                to="/Products"
                className="bg-white border border-purple-200 text-purple-700 hover:bg-purple-50 px-5 py-2.5 rounded-xl font-semibold text-sm transition shadow-sm"
              >
                ← Continue Shopping
              </Link>
              <button
                type="button"
                onClick={handleClearCart}
                className="bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 px-5 py-2.5 rounded-xl font-semibold text-sm transition"
              >
                Clear Cart
              </button>
            </div>
          )}
        </div>
        {cartItems.length === 0 ? (
          <div className="bg-white border border-purple-100 rounded-3xl p-12 sm:p-16 text-center shadow-md">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-500 max-w-md mx-auto mb-8">
              Looks like you haven&apos;t added anything to your cart yet.
              Explore our fashion collection and pick your favorites.
            </p>
            <Link
              to="/Products"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 hover:from-pink-700 hover:via-purple-700 hover:to-blue-700 text-white px-8 py-3 rounded-full font-bold shadow-md transition"
            >
              Browse Products →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-purple-100 rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition flex flex-col sm:flex-row gap-5 items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full sm:w-28 h-48 sm:h-28 object-cover rounded-xl bg-purple-50 flex-shrink-0"
                  />

                  <div className="flex-1 w-full text-center sm:text-left">
                    {item.category && (
                      <span className="inline-block text-xs font-bold text-purple-600 bg-purple-50 px-3 py-1 rounded-full mb-2">
                        {item.category}
                      </span>
                    )}
                    <h2 className="text-lg font-bold text-gray-900">
                      {item.name}
                    </h2>

                    <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                      <span className="text-xl font-extrabold text-purple-700">
                        ₹{Number(item.price).toLocaleString("en-IN")}
                      </span>
                      {item.oldPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          ₹{Number(item.oldPrice).toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Quantity & Subtotal */}
                  <div className="flex flex-col items-center sm:items-end gap-3 w-full sm:w-auto">
                    <div className="flex items-center gap-3 bg-purple-50 border border-purple-100 rounded-xl px-2 py-1.5">
                      <button
                        type="button"
                        onClick={() => dispatch(decreaseQty(item.id))}
                        className="w-8 h-8 rounded-lg bg-white text-purple-700 font-bold hover:bg-purple-100 transition shadow-sm"
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-bold text-gray-900">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => dispatch(increaseQty(item.id))}
                        className="w-8 h-8 rounded-lg bg-white text-purple-700 font-bold hover:bg-purple-100 transition shadow-sm"
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        +
                      </button>
                    </div>

                    <p className="text-sm font-semibold text-gray-700">
                      Subtotal:{" "}
                      <span className="text-gray-900 font-bold">
                        ₹
                        {(Number(item.price) * item.quantity).toLocaleString(
                          "en-IN",
                        )}
                      </span>
                    </p>

                    <button
                      type="button"
                      onClick={() => handleRemove(item)}
                      className="text-xs font-semibold text-red-600 hover:text-red-700 hover:underline transition"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-white border border-purple-100 rounded-2xl p-6 shadow-md sticky top-28">
              <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-4 mb-5">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Total Items</span>
                  <span className="font-semibold text-gray-900">
                    {totalItems}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>MRP Total</span>
                  <span className="font-semibold text-gray-900">
                    ₹{mrpTotal.toLocaleString("en-IN")}
                  </span>
                </div>
                {totalDiscount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span className="font-semibold">
                      − ₹{totalDiscount.toLocaleString("en-IN")}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Charges</span>
                  <span className="font-semibold text-green-600">Free</span>
                </div>
              </div>

              <div className="border-t border-dashed border-gray-200 my-5 pt-4 flex justify-between items-center">
                <span className="text-base font-bold text-gray-900">
                  Total Amount
                </span>
                <span className="text-2xl font-extrabold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  ₹{subTotal.toLocaleString("en-IN")}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="w-full bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 hover:from-pink-700 hover:via-purple-700 hover:to-blue-700 text-white py-3.5 rounded-xl font-bold shadow-md hover:shadow-lg transition"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
