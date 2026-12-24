import { useEffect, useState } from "react";
import {
  CardElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";
import userAxiosSecure from "../hooks/userAxiosSecure";
import { notyf } from "../api/utils";

const CartCheckoutForm = ({ cart = [], closeModal, refetch }) => {
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = userAxiosSecure();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);

  const [paid,setPaid] = useState(false);

  useEffect(() => {
    const createPaymentIntent = async () => {
      try {
        const { data } = await axiosSecure.post(
          "/create-cart-payment-intent"
        );
        setClientSecret(data.clientSecret);
      } catch (error) {
        console.error("Payment intent error:", error);
        notyf.error(
          error.response?.data?.message || "Could not start checkout."
        );
      } finally {
        setLoading(false);
      }
    };

    createPaymentIntent();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (paid || !stripe || !elements || !clientSecret || cart.length === 0) {
      return;
    }

    const card = elements.getElement(CardElement);

    if (!card) {
      notyf.error("Enter your card details.");
      return;
    }

    setPaying(true);

    try {
      const { error, paymentIntent } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card,
            billing_details: {
              name: user?.displayName,
              email: user?.email,
            },
          },
        }
      );

      if (error) {
        notyf.error(error.message || "Payment failed.");
        return;
      }

      if (paymentIntent?.status !== "succeeded") {
        notyf.error("Payment was not completed.");
        return;
      }

       setPaid(true);

      //payment history post api

      const paymentData = {
        email:user?.email,
        transactionId:paymentIntent?.id,
        price: cart.reduce(
          (sum, item) => sum + Number(item.price) * (Number(item.quantity) || 1),
          0
        ),
        date:new Date(),
        plantIds:cart.map((item)=>item.cartId),
        status:"Pending"
      };
console.log(paymentData);

      await axiosSecure.post("/payments",paymentData)

      // Save one order and update stock for each cart item.
      for (const item of cart) {
        const quantity = Number(item.quantity) || 1;

        await axiosSecure.post("/order", {
          customer: {
            name: user?.displayName,
            email: user?.email,
            image: user?.photoURL,
          },
          plantId: item.cartId,
          quantity,
          price: Number(item.price) * quantity,
          seller: item.seller?.email || item.seller,
          address: "",
          status: "Pending",
          transactionId: paymentIntent.id,
        });

        await axiosSecure.patch(`/plants/quantity/${item.cartId}`, {
          updateQuantity: quantity,
          status: "decrease",
        });
      }

      await axiosSecure.delete("/carts");
      await refetch();

      notyf.success("Order completed.");
      closeModal();
      navigate("/dashboard/myOrder");
    } catch (error) {
      console.error("Cart order error:", error);
      notyf.error(
        error.response?.data?.message ||
          "Payment succeeded, but order processing failed. Please contact the store before trying to pay again."
      );
    } finally {
      setPaying(false);
    }
  };

  if (loading) {
    return <p className="py-4 text-center">Preparing secure checkout…</p>;
  }

  if (!clientSecret) {
    return (
      <p className="py-4 text-center text-sm text-red-600">
        Checkout could not be started. Close this window and try again.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <CardElement
        options={{
          style: {
            base: {
              fontSize: "16px",
              color: "#424770",
              "::placeholder": {
                color: "#aab7c4",
              },
            },
            invalid: {
              color: "#9e2146",
            },
          },
        }}
      />

      <div className="mt-5 flex justify-around">
        <button
          type="submit"
          disabled={!stripe || paying}
          className="rounded-xl bg-green-700 px-5 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {paying ? "Processing…" : "Pay for cart"}
        </button>

        <button
          type="button"
          onClick={closeModal}
          disabled={!stripe || paid || paying}
          className="rounded-xl bg-red-100 px-5 py-2 font-semibold text-red-700 disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default CartCheckoutForm;