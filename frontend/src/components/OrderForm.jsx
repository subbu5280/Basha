import React, { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { FORM } from "@/constants/testIds";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const initial = {
  customer_name: "",
  phone: "",
  plates: 5,
  delivery_date: "",
  delivery_time: "",
  address: "",
  item: "Hyderabad Chicken Dum Biryani",
  notes: "",
};

const items = [
  "Hyderabad Chicken Dum Biryani",
  "Hyderabad Mutton Dum Biryani",
  "Veg Dum Biryani",
];

export const OrderForm = () => {
  const [form, setForm] = useState(initial);
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (Number(form.plates) < 5) {
      toast.error("Minimum 5 plates per order");
      return;
    }
    if (!form.delivery_date || !form.delivery_time) {
      toast.error("Please pick delivery date and time");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post(`${API}/orders`, {
        ...form,
        plates: Number(form.plates),
      });
      toast.success("Order request received! We'll call you shortly.", {
        description: `${form.plates} plate(s) on ${form.delivery_date} at ${form.delivery_time}`,
      });
      setForm(initial);
    } catch (err) {
      const detail = err?.response?.data?.detail;
      toast.error("Could not submit. Please try again or call 8919673150.", {
        description: typeof detail === "string" ? detail : undefined,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="order" className="py-24 lg:py-32 px-6 lg:px-12 bg-[#0d1a11] border-y border-[#23392A]">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12 text-center">
          <div className="ornate-divider mb-6 max-w-xs mx-auto">
            <span className="text-xs uppercase tracking-[0.5em]">Reserve Your Handi</span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-gold-gradient italic mb-3">
            Place an Order
          </h2>
          <p className="font-telugu text-xl text-[#A3B1A7]">ఆర్డర్ చేయండి</p>
          <p className="font-body text-sm text-[#A3B1A7] mt-4 max-w-xl mx-auto">
            Fill in the form below. We&apos;ll call you on the given number within 30 minutes
            to confirm your order. Minimum 5 plates. 2 hours advance notice.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          data-testid={FORM.root}
          className="bg-[#112116] border border-[#23392A] p-8 md:p-12 grid md:grid-cols-2 gap-x-8 gap-y-7"
        >
          <Field label="Your Name" te="మీ పేరు">
            <input
              required
              name="customer_name"
              value={form.customer_name}
              onChange={onChange}
              data-testid={FORM.name}
              placeholder="Eg. Ravi Reddy"
              className={inputCls}
            />
          </Field>

          <Field label="Phone Number" te="ఫోన్ నంబర్">
            <input
              required
              type="tel"
              name="phone"
              value={form.phone}
              onChange={onChange}
              data-testid={FORM.phone}
              placeholder="10-digit mobile"
              className={inputCls}
            />
          </Field>

          <Field label="Item" te="వంటకం">
            <select
              name="item"
              value={form.item}
              onChange={onChange}
              data-testid={FORM.item}
              className={`${inputCls} appearance-none cursor-pointer`}
            >
              {items.map((it) => (
                <option key={it} value={it} className="bg-[#0A130D]">
                  {it}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Plates (min 5)" te="ప్లేట్లు (కనీసం 5)">
            <input
              required
              type="number"
              min={5}
              max={500}
              name="plates"
              value={form.plates}
              onChange={onChange}
              data-testid={FORM.plates}
              className={inputCls}
            />
          </Field>

          <Field label="Delivery Date" te="డెలివరీ తేదీ">
            <input
              required
              type="date"
              name="delivery_date"
              value={form.delivery_date}
              onChange={onChange}
              data-testid={FORM.date}
              min={new Date().toISOString().slice(0, 10)}
              className={inputCls}
            />
          </Field>

          <Field label="Delivery Time" te="డెలివరీ సమయం">
            <input
              required
              type="time"
              name="delivery_time"
              value={form.delivery_time}
              onChange={onChange}
              data-testid={FORM.time}
              className={inputCls}
            />
          </Field>

          <Field label="Address" te="చిరునామా" full>
            <textarea
              required
              name="address"
              value={form.address}
              onChange={onChange}
              data-testid={FORM.address}
              rows={2}
              placeholder="House no, area, landmark, city"
              className={`${inputCls} resize-none`}
            />
          </Field>

          <Field label="Special Notes" te="ప్రత్యేక సూచనలు" full>
            <textarea
              name="notes"
              value={form.notes}
              onChange={onChange}
              data-testid={FORM.notes}
              rows={2}
              placeholder="Less spicy, extra raita, occasion etc."
              className={`${inputCls} resize-none`}
            />
          </Field>

          <div className="md:col-span-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-[#23392A]">
            <p className="text-xs uppercase tracking-[0.25em] text-[#A3B1A7]">
              Or call us directly:{" "}
              <a href="tel:8919673150" className="text-[#D4AF37] hover:text-[#EDC64B]">
                8919673150
              </a>
            </p>
            <button
              type="submit"
              disabled={submitting}
              data-testid={FORM.submit}
              className="bg-[#D4AF37] text-[#0A130D] font-semibold uppercase tracking-[0.2em] text-xs px-10 py-4 hover:bg-[#EDC64B] transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_0_30px_rgba(212,175,55,0.25)]"
            >
              {submitting ? "Sending…" : "Submit Order Request"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

const inputCls =
  "w-full bg-transparent border-b border-[#23392A] text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none rounded-none px-0 py-3 placeholder:text-[#A3B1A7]/40 transition-colors";

const Field = ({ label, te, children, full = false }) => (
  <label className={`flex flex-col gap-1 ${full ? "md:col-span-2" : ""}`}>
    <span className="text-[10px] uppercase tracking-[0.3em] text-[#A3B1A7]">
      {label}{" "}
      <span className="font-telugu text-[#D4AF37]/70 normal-case tracking-normal">
        • {te}
      </span>
    </span>
    {children}
  </label>
);
