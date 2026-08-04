import React from "react";
import { Link } from "react-router-dom";
import LineContactButton from "../../components/LineContactButton/LineContactButton.jsx";
import "./AppointmentSection.css";

export default function AppointmentSection() {
  return (
    <section className="appointment-section section-pad">
      <div>
        <p>Private Viewing</p>
        <h2>為一件翡翠，預留一段安靜的時間。</h2>
      </div>
      <div>
        <p>可選擇門市鑑賞、視訊導覽或 LINE 初步諮詢。顧問將依你的預算、圈口與收藏方向準備作品。</p>
        <div className="appointment-section__actions"><Link className="button button--light" to="/appointment">預約鑑賞</Link><LineContactButton /></div>
      </div>
    </section>
  );
}
