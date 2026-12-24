import { useQuery } from "@tanstack/react-query";
import {
  CreditCard,
  Leaf,
  ReceiptText,
  Wallet,
} from "lucide-react";

import useAuth from "../../../hooks/useAuth";
import userAxiosSecure from "../../../hooks/userAxiosSecure";

const PaymentHistory = () => {
  const { user } = useAuth();
  const axiosSecure = userAxiosSecure();

  const {
    data: payments = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["payments", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/payments/${encodeURIComponent(user.email)}`
      );
      return res.data;
    },
  });

  const totalAmount = payments.reduce(
    (sum, payment) => sum + Number(payment.price || 0),
    0
  );

  const formatPrice = (price) => `$${Number(price || 0).toFixed(2)}`;

  const statusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
      case "succeeded":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-amber-100 text-amber-800";
      case "cancelled":
      case "failed":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50/70 via-white to-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Page header */}
        <div className="mb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-green-100 bg-white px-4 py-2 text-sm font-semibold text-green-800 shadow-sm">
            <Leaf size={16} />
            Tree Planet Dashboard
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Payment <span className="text-green-700">History</span>
          </h1>

          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            View your plant purchases and transaction details.
          </p>
        </div>

        {/* Summary cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-800">
              <ReceiptText size={26} />
            </div>

            <div>
              <p className="text-sm font-medium text-gray-500">
                Total Transactions
              </p>
              <h2 className="mt-1 text-3xl font-extrabold text-gray-900">
                {payments.length}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-lime-100 text-green-800">
              <Wallet size={26} />
            </div>

            <div>
              <p className="text-sm font-medium text-gray-500">
                Total Recorded Amount
              </p>
              <h2 className="mt-1 text-3xl font-extrabold text-green-800">
                {formatPrice(totalAmount)}
              </h2>
            </div>
          </div>
        </div>

        {/* Payment table */}
        <section className="overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-green-100 bg-green-50/70 px-5 py-5 sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-800">
                <CreditCard size={22} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Transactions
                </h2>
                <p className="text-sm text-gray-500">
                  Your payment records
                </p>
              </div>
            </div>

            <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-green-700 ring-1 ring-green-100">
              {payments.length} records
            </span>
          </div>

          {isLoading && user?.email ? (
            <p className="p-8 text-center text-gray-500">
              Loading payment history...
            </p>
          ) : isError ? (
            <p className="p-8 text-center text-red-600">
              Could not load payment history.
            </p>
          ) : payments.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-700">
                <ReceiptText size={30} />
              </div>

              <h3 className="text-lg font-bold text-gray-800">
                No payment history yet
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Your payment records will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left">
                <thead>
                  <tr className="border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500">
                    <th className="px-6 py-4">#</th>
                    <th className="px-6 py-4">Transaction ID</th>
                    <th className="px-6 py-4">Plants</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {payments.map((payment, index) => (
                    <tr
                      key={payment._id}
                      className="transition-colors hover:bg-green-50/50"
                    >
                      <td className="px-6 py-5 text-sm font-medium text-gray-400">
                        {String(index + 1).padStart(2, "0")}
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
                            <ReceiptText size={19} />
                          </div>

                          <span className="font-mono text-sm font-medium text-gray-700">
                            {payment.transactionId}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-800">
                          <Leaf size={14} />
                          {payment.plantIds?.length || 0} plants
                        </span>
                      </td>

                      <td className="px-6 py-5 text-lg font-bold text-green-800">
                        {formatPrice(payment.price)}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle(
                            payment.status
                          )}`}
                        >
                          <span className="h-2 w-2 rounded-full bg-current" />
                          {payment.status || "Unknown"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default PaymentHistory;