import React from "react";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import useBodyScrollLock from "../../hooks/useBodyScrollLock.js";
import "./Modal.css";

export default function Modal({ open, title, children, onClose }) {
  const closeRef = useRef(null);
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKeyDown = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={title}>
      <button className="modal__backdrop" onClick={onClose} aria-label="關閉視窗" />
      <div className="modal__panel">
        <button ref={closeRef} className="modal__close" onClick={onClose} aria-label="關閉"><X size={22} /></button>
        {title && <h2>{title}</h2>}
        {children}
      </div>
    </div>
  );
}
