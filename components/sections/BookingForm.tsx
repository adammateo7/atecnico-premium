"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

export function BookingForm({ dict }: { dict: Dictionary }) {
  const [done, setDone] = useState(false);
  const f = dict.booking.form;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
  };

  if (done) {
    return (
      <p className="py-20 text-center font-[family-name:var(--font-cormorant)] text-2xl text-olive-600">
        {f.success}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="glass-ultra mx-auto max-w-lg space-y-5 rounded-3xl p-8 md:p-10">
      <div>
        <label className="label-caps mb-2 block">{f.name}</label>
        <input required className="input-field" />
      </div><div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label-caps mb-2 block">{f.email}</label>
          <input type="email" required className="input-field" />
        </div>
        <div>
          <label className="label-caps mb-2 block">{f.phone}</label>
          <input type="tel" required className="input-field" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label-caps mb-2 block">{f.service}</label>
          <select required className="input-field">
            {f.services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label-caps mb-2 block">{f.date}</label>
          <input type="date" required className="input-field" />
        </div>
      </div>
      <div>
        <label className="label-caps mb-2 block">{f.message}</label>
        <textarea rows={3} className="input-field resize-none" />
      </div>
      <button type="submit" className="btn-primary w-full">
        {f.submit}
      </button>
    </form>
  );
}
