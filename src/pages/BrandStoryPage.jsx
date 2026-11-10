
import React from "react";
import SEO from "../components/SEO/SEO.jsx";
import AppointmentSection from "../sections/AppointmentSection/AppointmentSection.jsx";

export default function BrandStoryPage() {
  return (
    <>
      <section className="page brand-page section-pad">
        <SEO
          title="品牌故事｜青玥 QINGYUE"
          description="青玥 QINGYUE，始於家人的翡翠珍藏，延續長輩的美學與品味。嚴選天然 A 貨翡翠，結合現代設計與細緻金工，讓翡翠成為世代傳承的美好。"
          path="/brand"
        />

        <div className="container brand-page__layout">
          {/* 左側：品牌標題 */}
          <div>
            <p>BRAND STORY · QINGYUE</p>
            <h1>
              一份來自家人的珍藏，
              <br />
              一段關於美的傳承。
            </h1>
          </div>

          {/* 右側：品牌故事 */}
          <div>
            <p>青玥的故事，始於家人的收藏。</p>

            <p>
              從小看著長輩珍藏翡翠，欣賞他們對色澤、
              質地與工藝的講究，也慢慢理解，真正值得
              珍惜的，不只是翡翠本身的價值，更是它背後
              承載的歲月、眼光與情感。
            </p>

            <p>
              我們希望將這份對翡翠的喜愛，以及長輩
              留下的美學與品味，延續給下一個世代。
            </p>

            <p>因此，青玥 QINGYUE 誕生了。</p>

            <p>
              我們嚴選天然 A 貨翡翠，結合現代設計與
              細緻金工，讓傳統翡翠不只是珍藏於盒中的
              寶物，也能自然融入現代生活，成為日常
              佩戴的美好。
            </p>

            <p>
              對青玥而言，每一件翡翠都有自己的樣貌
              與故事，每一次收藏，都是對美的欣賞，
              也是對情感的延續。
            </p>

            <p>
              讓長輩珍藏的美，成為下一個世代的傳承。
            </p>

            <p>
              <strong>青玥 QINGYUE</strong>
              <br />
              珍藏的不只是翡翠，更是時間留下的美。
            </p>
          </div>
        </div>
      </section>

      <AppointmentSection />
    </>
  );
}
