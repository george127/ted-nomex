"use client";

import dynamic from "next/dynamic";

const MapInner = dynamic(() => import("./PropertyMapInner"), {
  ssr: false,
  loading: () => <div className="estate-map estate-map-loading">Loading map…</div>,
});

export function PropertyMap({
  latitude,
  longitude,
  title,
}: {
  latitude: number | null;
  longitude: number | null;
  title: string;
}) {
  if (latitude == null || longitude == null) {
    return (
      <div className="estate-map estate-map-empty">
        <span className="material-symbols-outlined">location_off</span>
        <p>Location not pinned yet</p>
      </div>
    );
  }
  return <MapInner latitude={latitude} longitude={longitude} title={title} />;
}
