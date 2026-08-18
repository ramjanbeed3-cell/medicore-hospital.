import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CreditCard, Wallet, CheckCircle2 } from "lucide-react";
import { api } from "../api/client";

export default function Payment() {
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState("Online");
  const [method, setMethod] = useState("UPI");
  const [amount, setAmount] = useState("800");
  const [processing, setProcessing] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const appointmentId = searchParams.get("appointmentId") || null;

  const onPay = async (e) => {
    e.preventDefault();
    setProcessing(true);
    // Online: in production this hands off to a real gateway (Razorpay/Stripe)
    // and only records the payment after the gateway confirms success.
    // Offline: reception records cash/card collected at the counter directly.
    const result = await api.createPayment({
      appointmentId,
      amount: Number(amount),
      mode,
      method: mode === "Online" ? method : "Cash/Card at counter",
    });
    setProcessing(false);
    setReceipt(result);
  };

  if (receipt) {
    return (
      <div className="max-w-md mx-auto px-5 py-24 text-center">
        <CheckCircle2 className="mx-auto text-mint" size={44} />
        <h1 className="font-display text-2xl text-ink mt-4">Payment recorded</h1>
        <p className="text-slate text-sm mt-2">
          Receipt #{receipt.id} · ₹{receipt.amount} · {receipt.mode} · {receipt.method}
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-5 md:px-8 py-12">
      <h1 className="font-display text-3xl text-ink">Payment</h1>
      <p className="text-slate mt-1 text-sm">
        {appointmentId ? `For appointment #${appointmentId}` : "Consultation and service fees."}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          onClick={() => setMode("Online")}
          className={`flex items-center gap-2 justify-center rounded-card border py-3 text-sm font-semibold ${
            mode === "Online" ? "bg-navy text-white border-navy" : "border-black/10 text-ink/70"
          }`}
        >
          <CreditCard size={16} /> Pay online
        </button>
        <button
          onClick={() => setMode("Offline")}
          className={`flex items-center gap-2 justify-center rounded-card border py-3 text-sm font-semibold ${
            mode === "Offline" ? "bg-navy text-white border-navy" : "border-black/10 text-ink/70"
          }`}
        >
          <Wallet size={16} /> Pay at counter
        </button>
      </div>

      <form onSubmit={onPay} className="mt-6 bg-white border border-black/5 rounded-card p-6 flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-ink/80">Amount (₹)</span>
          <input type="number" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} className="input" required />
        </label>

        {mode === "Online" ? (
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-ink/80">Payment method</span>
            <select value={method} onChange={(e) => setMethod(e.target.value)} className="input">
              <option value="UPI">UPI</option>
              <option value="Card">Debit / Credit Card</option>
              <option value="NetBanking">Net Banking</option>
            </select>
            <span className="text-xs text-slate mt-1">
              Demo checkout — a real build hands this to a gateway (Razorpay/Stripe) and only records payment after their confirmation callback.
            </span>
          </label>
        ) : (
          <p className="text-sm text-ink/70 bg-canvas rounded-md p-3">
            Show this screen at the reception counter — staff will confirm cash or card payment and mark it received.
          </p>
        )}

        <button type="submit" disabled={processing} className="bg-mint text-navy-dark font-semibold rounded-md py-3 text-sm disabled:opacity-50">
          {processing ? "Processing…" : mode === "Online" ? `Pay ₹${amount}` : "Confirm at counter"}
        </button>
      </form>
    </div>
  );
}