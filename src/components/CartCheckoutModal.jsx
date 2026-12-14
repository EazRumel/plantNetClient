import { Fragment } from "react";
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "./CheckOutForm";
import CartCheckoutForm from "./CartCheckoutForm";



const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC);

const formatPrice = (price) => `$${Number(price || 0).toFixed(2)}`;

const CartCheckoutModal = ({
  isOpen,
  closeModal,
  cart,
  totalQuantity,
  totalPrice,
  refetch,
}) => {
  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={closeModal}>
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm" />
        </TransitionChild>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 translate-y-4 scale-95"
              enterTo="opacity-100 translate-y-0 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 translate-y-0 scale-100"
              leaveTo="opacity-0 translate-y-3 scale-95"
            >
              <DialogPanel className="w-full max-w-lg transform overflow-hidden rounded-3xl border border-green-100 bg-white shadow-2xl">
                <div className="relative overflow-hidden bg-gradient-to-br from-green-800 via-green-700 to-emerald-600 px-6 py-6 text-white">
                  <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full bg-white/10" />
                  <div className="absolute -bottom-12 right-20 h-24 w-24 rounded-full bg-white/10" />

                  <div className="relative flex items-start justify-between gap-3">
                    <div>
                      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-green-50">
                        <span className="h-2 w-2 rounded-full bg-lime-300" />
                        TREE PLANET CHECKOUT
                      </div>

                      <DialogTitle
                        as="h2"
                        className="text-2xl font-bold tracking-tight"
                      >
                        Review Your Order
                      </DialogTitle>

                      <p className="mt-2 text-sm leading-6 text-green-50">
                        Check your cart and complete your secure payment.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={closeModal}
                      aria-label="Close checkout"
                      className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/70"
                    >
                      <span className="text-xl leading-none">&times;</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-5 p-5 sm:p-6">
                  <div className="rounded-2xl border border-green-100 bg-green-50/70 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-widest text-green-800">
                        Order Summary
                      </p>
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-green-700 shadow-sm">
                        {cart.length} {cart.length === 1 ? "item" : "items"}
                      </span>
                    </div>

                    <div className="max-h-48 space-y-3 overflow-y-auto">
                      {cart.map((item) => {
                        const quantity = Number(item.quantity) || 1;
                        const subtotal =
                          Number(item.price || 0) * quantity;

                        return (
                          <div
                            key={item._id}
                            className="flex items-center justify-between gap-3 text-sm"
                          >
                            <div className="min-w-0">
                              <p className="truncate font-semibold text-gray-800">
                                {item.name}
                              </p>
                              <p className="text-xs text-gray-500">
                                {quantity} × {formatPrice(item.price)}
                              </p>
                            </div>
                            <p className="shrink-0 font-semibold text-green-800">
                              {formatPrice(subtotal)}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="my-4 border-t border-dashed border-green-200" />

                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold text-gray-800">
                          Total amount
                        </p>
                        <p className="text-xs text-gray-500">
                          {totalQuantity} plants
                        </p>
                      </div>
                      <p className="text-2xl font-extrabold tracking-tight text-green-800">
                        {formatPrice(totalPrice)}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-gray-100 bg-white p-3 sm:p-4">
                    <div className="mb-3">
                      <p className="font-semibold text-gray-800">
                        Secure Payment
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Complete your payment below to place your order.
                      </p>
                    </div>

                  <Elements stripe={stripePromise}>
<CartCheckoutForm
  cart={cart}
  closeModal={closeModal}
  refetch={refetch}
/>
</Elements>
                  </div>

                  <p className="text-center text-xs leading-5 text-gray-400">
                    Thank you for choosing Tree Planet. Let’s grow greener
                    together.
                  </p>
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default CartCheckoutModal;