import React from "react";
export default function LoadingState({ label = "載入中" }) {
  return <div className="loading-state" role="status">{label}</div>;
}
