import React from "react";
import { useState } from "react";
import { useAppointment } from "../../context/AppointmentContext.jsx";
import "./AppointmentForm.css";

const initialForm = {
  name: "",
  phone: "",
  lineId: "",
  email: "",
  product: "",
  method: "Store viewing",
  date: "",
  message: ""
};

export default function AppointmentForm() {
  const { selectedProduct } = useAppointment();
  const [form, setForm] = useState(() => ({ ...initialForm, product: selectedProduct?.name || "" }));
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (!form.name || !form.phone || !form.method) {
      setError("Please enter your name, phone number, and viewing method.");
      return;
    }

    setStatus("loading");
    window.setTimeout(() => {
      const requests = JSON.parse(window.localStorage.getItem("jadeMaisonAppointments") || "[]");
      requests.push({ ...form, id: `appt_${Date.now()}`, createdAt: new Date().toISOString() });
      window.localStorage.setItem("jadeMaisonAppointments", JSON.stringify(requests));
      setStatus("success");
      setForm(initialForm);
    }, 400);
  }

  return (
    <form className="appointment-form" onSubmit={handleSubmit}>
      <label>Name<input value={form.name} onChange={(event) => update("name", event.target.value)} autoComplete="name" /></label>
      <label>Phone<input value={form.phone} onChange={(event) => update("phone", event.target.value)} autoComplete="tel" /></label>
      <label>LINE ID<input value={form.lineId} onChange={(event) => update("lineId", event.target.value)} /></label>
      <label>Email<input value={form.email} onChange={(event) => update("email", event.target.value)} autoComplete="email" /></label>
      <label>Interested piece<input value={form.product} onChange={(event) => update("product", event.target.value)} /></label>
      <label>Viewing method<select value={form.method} onChange={(event) => update("method", event.target.value)}><option>Store viewing</option><option>Video consultation</option><option>LINE consultation</option></select></label>
      <label>Preferred date<input type="date" value={form.date} onChange={(event) => update("date", event.target.value)} /></label>
      <label className="appointment-form__full">Message<textarea value={form.message} onChange={(event) => update("message", event.target.value)} rows="5" /></label>
      {error && <p className="appointment-form__error">{error}</p>}
      {status === "success" && <p className="appointment-form__success">Your request has been saved. Please contact us through LINE to complete the appointment.</p>}
      <button className="button" disabled={status === "loading"}>{status === "loading" ? "Saving" : "Submit request"}</button>
    </form>
  );
}