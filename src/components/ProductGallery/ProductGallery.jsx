import React from "react";
import { useState } from "react";
import { Maximize2 } from "lucide-react";
import Modal from "../Modal/Modal.jsx";
import "./ProductGallery.css";

export default function ProductGallery({ product }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  return (
    <div className="product-gallery">
      <button className="product-gallery__main" onClick={() => setOpen(true)} aria-label="放大圖片">
        <img src={product.images[active]} alt={`${product.name} 圖片 ${active + 1}`} width="1100" height="1400" decoding="async" />
        <Maximize2 size={20} />
      </button>
      <div className="product-gallery__thumbs" aria-label="產品縮圖">
        {product.images.map((image, index) => (
          <button key={image} className={active === index ? "is-active" : ""} onClick={() => setActive(index)} aria-label={`查看圖片 ${index + 1}`}>
            <img src={image} alt="" loading="lazy" width="160" height="200" />
          </button>
        ))}
      </div>
      <Modal open={open} title={product.name} onClose={() => setOpen(false)}>
        <img className="product-gallery__modal-image" src={product.images[active]} alt={product.name} />
      </Modal>
    </div>
  );
}
