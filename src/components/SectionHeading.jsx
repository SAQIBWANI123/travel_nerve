import React from "react";

export default function SectionHeading({ eyebrow, title, text, dark, center }) {
  return (
    <div className="section-heading" style={center ? { textAlign: "center", margin: "0 auto 50px" } : {}}>
      {eyebrow && <span className={`eyebrow ${dark ? "" : "eyebrow-dark"}`}>{eyebrow}</span>}
      <h2 dangerouslySetInnerHTML={{ __html: title }} />
      {text && <p>{text}</p>}
    </div>
  );
}
