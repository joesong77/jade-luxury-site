import React from "react";
import SEO from "../components/SEO/SEO.jsx";
import AppointmentForm from "../components/AppointmentForm/AppointmentForm.jsx";
import LineContactButton from "../components/LineContactButton/LineContactButton.jsx";

export default function AppointmentPage() {
  return (
    <section className="page appointment-page section-pad">
      <SEO title="私人鑑賞預約" description="預約門市、視訊或 LINE 翡翠珠寶鑑賞服務。" path="/appointment" />
      <div className="container appointment-page__layout">
        <div><p>Private Viewing</p><h1>預約一場只為你準備的翡翠鑑賞。</h1><p>填寫需求後，顧問會依預算、圈口、喜好色澤與收藏方向準備作品。</p><LineContactButton /></div>
        <AppointmentForm />
      </div>
    </section>
  );
}
