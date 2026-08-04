import React from "react";
import { Link, useParams } from "react-router-dom";
import SEO from "../components/SEO/SEO.jsx";

export default function CheckoutResultPage() {
  const { status } = useParams();
  const success = status === "success";
  return (
    <section className="page section-pad checkout-result">
      <SEO title={success ? "付款完成" : "付款取消"} description="線上付款結果" path={`/checkout/${status}`} />
      <div className="reading">
        <h1>{success ? "付款流程已完成" : "付款已取消"}</h1>
        <p>{success ? "感謝你的訂購，顧問會進一步確認交付與保險配送安排。" : "你尚未完成付款，可回到商品頁重新建立付款或改預約鑑賞。"}</p>
        <Link className="button" to="/collections">回到珠寶系列</Link>
      </div>
    </section>
  );
}
