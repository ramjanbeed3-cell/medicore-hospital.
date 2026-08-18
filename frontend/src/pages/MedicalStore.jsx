import { useEffect, useState } from "react";
import { Pill, ShoppingCart, CheckCircle2 } from "lucide-react";
import { api } from "../api/client";

export default function MedicalStore() {
  const [catalog, setCatalog] = useState([]);
  const [cart, setCart] = useState({}); // { medicineId: quantity }
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState(null);

  useEffect(() => {
    api.getMedicalStoreCatalog().then(setCatalog);
  }, []);

  const setQty = (id, qty) => setCart((c) => ({ ...c, [id]: Math.max(0, qty) }));

  const cartItems = Object.entries(cart).filter(([, qty]) => qty > 0);
  const total = cartItems.reduce((sum, [id, qty]) => {
    const med = catalog.find((m) => m.id === Number(id));
    return sum + (med ? qty * 12 : 0); // flat demo unit price — wire to real pricing later
  }, 0);

  const placeOrder = async () => {
    const items = cartItems.map(([medicineId, quantity]) => ({ medicineId: Number(medicineId), quantity }));
    const result = await api.placeMedicalStoreOrder({ patientPhone: phone, items });
    setOrder(result);
    setCart({});
  };

  if (order) {
    return (
      <div className="max-w-lg mx-auto px-5 py-24 text-center">
        <CheckCircle2 className="mx-auto text-mint" size={44} />
        <h1 className="font-display text-2xl text-ink mt-4">Order placed</h1>
        <p className="text-slate text-sm mt-2">
          Order #{order.orderId} · Status: {order.status}. Collect at the pharmacy counter or choose delivery at checkout in a future update.
        </p>
        <button onClick={() => setOrder(null)} className="mt-6 text-sm font-semibold text-navy hover:text-mint">
          Order more
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-5 md:px-8 py-12">
      <h1 className="font-display text-3xl text-ink flex items-center gap-2"><Pill className="text-mint" /> Medical store</h1>
      <p className="text-slate mt-1 text-sm">Order from the hospital pharmacy for counter pickup.</p>

      <div className="grid md:grid-cols-[1fr_320px] gap-6 mt-8">
        <div className="grid sm:grid-cols-2 gap-4">
          {catalog.map((m) => (
            <div key={m.id} className="bg-white border border-black/5 rounded-card p-4">
              <p className="font-display text-base text-ink">{m.name}</p>
              <p className="text-xs text-slate mt-0.5">{m.category} · {m.unit}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-sm text-ink/70">
                  {m.stockQuantity > m.reorderLevel ? "In stock" : "Limited stock"}
                </span>
                <div className="flex items-center gap-2">
                  <button onClick={() => setQty(m.id, (cart[m.id] || 0) - 1)} className="w-7 h-7 rounded-md border border-black/10 text-sm">−</button>
                  <span className="w-5 text-center text-sm">{cart[m.id] || 0}</span>
                  <button onClick={() => setQty(m.id, (cart[m.id] || 0) + 1)} className="w-7 h-7 rounded-md border border-black/10 text-sm">+</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-black/5 rounded-card p-5 h-fit sticky top-20">
          <p className="font-display text-lg text-ink flex items-center gap-2 mb-3"><ShoppingCart size={18} /> Your order</p>
          {cartItems.length === 0 ? (
            <p className="text-sm text-slate">Cart is empty.</p>
          ) : (
            <ul className="flex flex-col gap-2 text-sm mb-4">
              {cartItems.map(([id, qty]) => {
                const med = catalog.find((m) => m.id === Number(id));
                return <li key={id} className="flex justify-between"><span>{med?.name} × {qty}</span></li>;
              })}
            </ul>
          )}
          <p className="text-sm font-semibold text-ink border-t border-black/5 pt-3">Estimated total: ₹{total}</p>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone number for pickup"
            className="input mt-3"
          />
          <button
            onClick={placeOrder}
            disabled={cartItems.length === 0 || !phone}
            className="w-full mt-3 bg-mint text-navy-dark font-semibold rounded-md py-2.5 text-sm disabled:opacity-40"
          >
            Place order
          </button>
        </div>
      </div>
    </div>
  );
}