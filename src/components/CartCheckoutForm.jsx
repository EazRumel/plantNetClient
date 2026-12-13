import { useEffect, useState } from "react";
import {
  CardElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";

import userAxiosSecure from "../hooks/userAxiosSecure";
import { notyf } from "../api/utils";


const CartCheckoutForm = ({ closeModal, refetch }) => {
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = userAxiosSecure();
  const navigate = useNavigate();

  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);

  console.log(clientSecret);

  // Ask the server to create a PaymentIntent for the logged-in user's cart.
  useEffect(() => {
    const createPaymentIntent = async () => {
      try {
        const { data } = await axiosSecure.post(
          "/create-cart-payment-intent"
        );
        setClientSecret(data.clientSecret);
        console.log("Your data is: ",data);

      } catch (error) {
        console.error(error);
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

    if (!stripe || !elements || !clientSecret) return;

    const card = elements.getElement(CardElement);
    if (!card) return;

    setPaying(true);

    try {
      const { error, paymentIntent } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card,
          },
        }
      );

      if (error) {
        notyf.error(error.message || "Payment failed.");
        return;
      }

      if (paymentIntent?.status === "succeeded") {
        notyf.success("Payment completed.");
        await refetch();
        closeModal();
        navigate("/dashboard/myOrder");
      }
    } catch (error) {
      console.error(error);
      notyf.error("Could not complete payment.");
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
          disabled={paying}
          className="rounded-xl bg-red-100 px-5 py-2 font-semibold text-red-700 disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default CartCheckoutForm;