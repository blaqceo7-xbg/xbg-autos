"use client";

import { useState } from "react";

export default function CheckoutPage() {
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: "",
    country: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function update(event) {
    setCustomer({
      ...customer,
      [event.target.name]: event.target.value,
    });
  }

  function submit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="container section max-w-4xl">
      <p className="eyebrow">Purchase enquiry</p>
      <h1 className="mt-2 text-4xl font-black text-[#102b46]">
        Request your vehicle
      </h1>
      <p className="mt-4 leading-7 text-gray-600">
        Submit your vehicle and contact details to request a quotation. USDT on
        BNB Smart Chain is the intended payment method, subject to confirmation
        of the seller and receiving wallet.
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_0.8fr]">
        <form onSubmit={submit} className="rounded-xl border p-6">
          <h2 className="text-xl font-bold text-[#102b46]">
            Customer information
          </h2>

          <div className="mt-6 grid gap-4">
            <label className="text-sm font-semibold">
              Full name
              <input
                required
                name="name"
                value={customer.name}
                onChange={update}
                className="field mt-2"
                placeholder="Your full name"
              />
            </label>

            <label className="text-sm font-semibold">
              Email address
              <input
                required
                type="email"
                name="email"
                value={customer.email}
                onChange={update}
                className="field mt-2"
                placeholder="you@example.com"
              />
            </label>

            <label className="text-sm font-semibold">
              WhatsApp / phone
              <input
                required
                name="phone"
                value={customer.phone}
                onChange={update}
                className="field mt-2"
                placeholder="Country code and number"
              />
            </label>

            <label className="text-sm font-semibold">
              Vehicle requested
              <input
                required
                name="vehicle"
                value={customer.vehicle}
                onChange={update}
                className="field mt-2"
                placeholder="Vehicle make and model"
              />
            </label>

            <label className="text-sm font-semibold">
              Destination country
              <input
                required
                name="country"
                value={customer.country}
                onChange={update}
                className="field mt-2"
                placeholder="Where should the vehicle be delivered?"
              />
            </label>

            <button type="submit" className="btn-primary mt-2 w-full">
              Submit purchase enquiry
            </button>
          </div>

          {submitted && (
            <div className="mt-5 rounded-lg bg-green-50 p-4 text-sm leading-6 text-green-900">
              Your enquiry has been prepared in this demonstration. No order has
              been sent or payment taken. Connect a secure order service before
              using this form for real customers.
            </div>
          )}
        </form>

        <aside className="h-fit rounded-xl bg-[#f5f7fa] p-6">
          <h2 className="text-xl font-bold text-[#102b46]">Payment method</h2>

          <div className="mt-5 rounded-lg border bg-white p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#19ce79] font-black text-white">
                ₮
              </div>
              <div>
                <p className="font-bold">Tether USD (USDT)</p>
                <p className="text-xs text-gray-500">
                  BEP-20 · BNB Smart Chain
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-3 text-sm leading-6 text-gray-600">
            <p>
              <strong className="text-[#102b46]">Payment recipient:</strong> XBG
              Autos
            </p>
            <p>
              <strong className="text-[#102b46]">Network:</strong> BNB Smart
              Chain
            </p>
            <p>
              <strong className="text-[#102b46]">Currency:</strong> USDT only
            </p>
            <p>
              <strong className="text-[#102b46]">Wallet Address:</strong>{" "}
              0xF20488049904ce5d1D3b2779adAB180D3184AB10
            </p>
          </div>
          <div className="mt-5 rounded-lg border border-green-300 bg-green-50 p-4 text-xs leading-6 text-green-900">
            <strong>Payment is enabled.</strong>
            <br />
            The receiving wallet must be verified as controlled by the named
            payment recipient before a live address or transfer function is
            published. Always confirm the final USDT amount, network and
            recipient independently.
          </div>
        </aside>
      </div>
    </div>
  );
}
