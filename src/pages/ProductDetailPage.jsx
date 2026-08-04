import React from "react";
import { useCallback, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Calendar, CreditCard, ShieldCheck } from "lucide-react";
import SEO from "../components/SEO/SEO.jsx";
import ProductGallery from "../components/ProductGallery/ProductGallery.jsx";
import LineContactButton from "../components/LineContactButton/LineContactButton.jsx";
import { useAppointment } from "../context/AppointmentContext.jsx";
import { products } from "../data/products.js";
import { formatPrice } from "../utils/formatPrice.js";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);
  const navigate = useNavigate();
  const { chooseProduct } = useAppointment();
  const [loading, setLoading] = useState(false);

  const reserve = useCallback(() => {
    chooseProduct(product);
    navigate("/appointment");
  }, [chooseProduct, navigate, product]);

  function checkout() {
    setLoading(true);
    window.setTimeout(() => {
      navigate(`/checkout/success?staticPayment=demo&product=${product.slug}`);
    }, 450);
  }

  if (!product) {
    return <section className="page section-pad"><div className="container"><h1>Product not found</h1><Link to="/collections">Back to collections</Link></div></section>;
  }

  return (
    <section className="page product-detail section-pad">
      <SEO title={product.name} description={product.description} path={`/products/${product.slug}`} jsonLd={{ "@context": "https://schema.org", "@type": "Product", name: product.name, description: product.description, offers: product.price ? { "@type": "Offer", priceCurrency: "TWD", price: product.price } : undefined }} />
      <div className="container product-detail__layout">
        <ProductGallery product={product} />
        <article className="product-detail__info">
          <Link className="breadcrumb" to="/collections">Collections</Link>
          <p>{product.englishName}</p>
          <h1>{product.name}</h1>
          <strong>{formatPrice(product.price)}</strong>
          <p>{product.story}</p>
          <dl>
            <div><dt>Material</dt><dd>{product.material}</dd></div>
            <div><dt>Color</dt><dd>{product.color}</dd></div>
            <div><dt>Size</dt><dd>{product.size}</dd></div>
            <div><dt>Weight</dt><dd>{product.weight}</dd></div>
            <div><dt>Certificate</dt><dd>{product.certificate ? "Natural jade certificate included" : "Certificate available on request"}</dd></div>
          </dl>
          <div className="product-detail__actions">
            {product.priceOnRequest ? <button className="button" onClick={reserve}><Calendar size={18} />Book viewing</button> : <button className="button" onClick={checkout} disabled={loading}><CreditCard size={18} />{loading ? "Preparing" : "Demo checkout"}</button>}
            <LineContactButton />
          </div>
          <p className="product-detail__note"><ShieldCheck size={17} /> This Netlify static version has no backend. Use payment links or Netlify Functions before accepting real payments.</p>
        </article>
      </div>
    </section>
  );
}