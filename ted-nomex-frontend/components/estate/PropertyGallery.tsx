"use client";

import { useState } from "react";

export function PropertyGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const valid = images.filter(Boolean);
  const [active, setActive] = useState(0);

  if (valid.length === 0) {
    return (
      <div className="estate-gallery estate-gallery-empty">
        <span className="material-symbols-outlined">image</span>
        <p>No images for this property yet</p>
      </div>
    );
  }

  return (
    <div className="estate-gallery">
      <div
        className="estate-gallery-main"
        style={{ backgroundImage: "url('" + valid[active] + "')" }}
        aria-label={title + " — image " + (active + 1) + " of " + valid.length}
      />
      {valid.length > 1 && (
        <div className="estate-gallery-thumbs">
          {valid.map((src, i) => (
            <button
              key={src + i}
              type="button"
              className={"estate-gallery-thumb" + (i === active ? " active" : "")}
              style={{ backgroundImage: "url('" + src + "')" }}
              onClick={() => setActive(i)}
              aria-label={"View image " + (i + 1)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
