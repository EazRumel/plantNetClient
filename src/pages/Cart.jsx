import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BookmarkX,
  ShoppingBag,
  ArrowRight,
  Leaf,
  ShoppingBasket,
  Sprout,
} from "lucide-react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

import useCart from "../hooks/useCart";
import userAxiosSecure from "../hooks/userAxiosSecure";
import { notyf } from "../api/utils";
import CheckoutForm from "../components/CheckOutForm";
import CartCheckoutModal from "../components/CartCheckoutModal";


const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC);

const Cart = () => {
  const [cart, refetch] = useCart();
  const axiosSecure = userAxiosSecure();
  const [deletingId, setDeletingId] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);

  const totalQuantity = cart.reduce(
    (sum, item) => sum + Number(item.quantity || 1),
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  const formatPrice = (price) => `$${Number(price).toFixed(2)}`;

  const handleDelete = async (id) => {
    const deletedItem = cart.find((item) => item._id === id);

    try {
      setDeletingId(id);
      const response = await axiosSecure.delete(`/carts/${id}`);

      if (response.data.deletedCount > 0) {
        notyf.success(`${deletedItem?.name || "Plant"} removed from cart`);
        await refetch();
      } else {
        notyf.error("This item could not be removed.");
      }
    } catch (error) {
      console.error("Cart deletion error:", error);
      notyf.error("Failed to remove the plant.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50/70 via-white to-white pb-16 pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-green-100 bg-white px-4 py-2 text-sm font-semibold text-green-800 shadow-sm">
            <Leaf size={16} />
            Your Green Collection
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Your Shopping <span className="text-green-700">Cart</span>
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
            Review your plants and continue to secure checkout.
          </p>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-2xl border border-green-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-800">
              <ShoppingBasket size={26} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">
                Items in your cart
              </p>
              <h2 className="mt-1 text-3xl font-extrabold text-gray-900">
                {cart.length}
              </h2>
              <p className="text-xs text-gray-400">
                {totalQuantity} plants in total
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-green-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-lime-100 text-green-800">
              <ShoppingBag size={26} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">
                Total cart value
              </p>
              <h2 className="mt-1 text-3xl font-extrabold text-green-800">
                {formatPrice(totalPrice)}
              </h2>
            </div>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-3xl border border-green-100 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-green-50 text-green-700">
              <Sprout size={46} strokeWidth={1.5} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              Your cart is waiting to grow!
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500">
              Explore the collection and find the perfect plants for your space.
            </p>
            <Link
              to="/plants"
              className="group mt-7 inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-green-800"
            >
              <Leaf size={18} />
              Explore Plants
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm">
            <div className="flex flex-col gap-2 border-b border-green-100 bg-green-50/70 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Selected Plants
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Review the plants in your cart.
                </p>
              </div>
              <span className="w-fit rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-green-800 ring-1 ring-green-100">
                {cart.length} {cart.length === 1 ? "item" : "items"}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-gray-100 text-xs uppercase tracking-wider text-gray-400">
                    <th className="px-6 py-5 font-semibold">#</th>
                    <th className="px-6 py-5 font-semibold">Plant</th>
                    <th className="px-6 py-5 font-semibold">Category</th>
                    <th className="px-6 py-5 font-semibold">Unit price</th>
                    <th className="px-6 py-5 font-semibold">Quantity</th>
                    <th className="px-6 py-5 font-semibold">Subtotal</th>
                    <th className="px-6 py-5 text-right font-semibold">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {cart.map((item, index) => {
                    const quantity = Number(item.quantity) || 1;
                    const subtotal = Number(item.price || 0) * quantity;

                    return (
                      <tr key={item._id} className="hover:bg-green-50/50">
                        <td className="px-6 py-5 text-sm text-gray-400">
                          {String(index + 1).padStart(2, "0")}
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-4">
                            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-green-100 bg-green-50">
                              <img
                                src={item.image}
                                alt={item.name}
                                loading="lazy"
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div>
                              <p className="font-bold text-gray-900">
                                {item.name}
                              </p>
                              <p className="mt-1 text-xs text-gray-400">
                                Plant ID: {item.cartId}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-800">
                            {item.category}
                          </span>
                        </td>
                        <td className="px-6 py-5 font-semibold text-gray-700">
                          {formatPrice(item.price)}
                        </td>
                        <td className="px-6 py-5">{quantity}</td>
                        <td className="px-6 py-5 font-bold text-green-800">
                          {formatPrice(subtotal)}
                        </td>
                        <td className="px-6 py-5 text-right">
                          <button
                            type="button"
                            onClick={() => handleDelete(item._id)}
                            disabled={deletingId === item._id}
                            aria-label={`Remove ${item.name} from cart`}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-100 text-red-500 hover:bg-red-50 disabled:opacity-50"
                          >
                            {deletingId === item._id ? (
                              <span className="h-4 w-4 animate-spin rounded-full border-2 border-red-200 border-t-red-600" />
                            ) : (
                              <BookmarkX size={19} />
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col gap-5 border-t border-green-100 bg-gray-50/70 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <Link
                to="/plants"
                className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-600"
              >
                <ArrowRight size={17} className="rotate-180" />
                Continue Shopping
              </Link>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
                <div>
                  <p className="text-sm text-gray-500">Total price</p>
                  <p className="text-xs text-gray-400">
                    {totalQuantity} plants selected
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-green-800">
                    {formatPrice(totalPrice)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowCheckout(true)}
                  className="rounded-xl bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
                >
                  Pay {formatPrice(totalPrice)}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {showCheckout && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-title"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 id="checkout-title" className="text-xl font-bold">
                Complete your purchase
              </h2>
              <button
                type="button"
                onClick={() => setShowCheckout(true)}
                className="text-gray-500 hover:text-gray-800"
                aria-label="Close checkout"
              >
                ✕
              </button>
            </div>

           <CartCheckoutModal
  isOpen={showCheckout}
  closeModal={() => setShowCheckout(false)}
  cart={cart}
  totalQuantity={totalQuantity}
  totalPrice={totalPrice}
  refetch={refetch}
/>
          </div>
        </div>
      )}
    </main>
  );
};

export default Cart;