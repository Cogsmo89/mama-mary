"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";
import type { Apparition } from "@/lib/utils/content";

// [longitude, latitude]
const COORDS: Record<string, [number, number]> = {
  guadalupe:    [-99.1175,  19.4849],
  lourdes:      [ -0.0461,  43.0995],
  fatima:       [ -8.6722,  39.6175],
  knock:        [ -8.9131,  53.7916],
  kibeho:       [ 29.5511,  -2.6312],
  akita:        [140.1024,  39.7186],
  "la-salette": [  5.9797,  44.8643],
  banneux:      [  5.7483,  50.5114],
  beauraing:    [  4.9536,  50.1119],
  pillar:       [ -0.8780,  41.6561],
  czestochowa:  [ 19.1203,  50.8118],
  aparecida:    [-45.2308, -22.8467],
  "la-vang":    [107.0094,  16.7372],
  velankanni:   [ 79.8500,  10.6822],
  laus:         [  6.1820,  44.4631],
  pontmain:     [ -1.0167,  48.3500],
  champion:     [-87.8950,  44.5470],
  "good-success":[-78.5167,  -0.2150],
  "las-lajas":  [-77.5856,   0.8047],
  walsingham:   [  0.8769,  52.8939],
  zeitoun:      [ 31.3210,  30.1167],
  coromoto:     [-69.7333,   9.0500],
};

const GEO_URL = "/world-110m.json";

export function WorldMap({ items }: { items: Apparition[] }) {
  const [hover, setHover] = useState<string | null>(null);
  const hovered = hover ? items.find((a) => a.slug === hover) : null;

  return (
    <div className="relative glass-card rounded-3xl p-4 sm:p-6 lg:p-10 overflow-hidden">
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-marian-light/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-gold/20 rounded-full blur-3xl pointer-events-none" />

      <p className="text-center text-[11px] uppercase tracking-[0.4em] text-gold-deep mb-4 font-semibold relative">
        ✦ Where Heaven Touched the Earth
      </p>

      <div className="relative w-full" style={{ aspectRatio: "2 / 1" }}>
        <ComposableMap
          projection="geoEqualEarth"
          projectionConfig={{ scale: 175, center: [10, 15] }}
          style={{ width: "100%", height: "100%" }}
        >
          <ZoomableGroup zoom={1} minZoom={1} maxZoom={4} center={[10, 15]}>
            <Geographies geography={GEO_URL}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    style={{
                      default: {
                        fill: "rgba(30, 58, 138, 0.12)",
                        stroke: "rgba(30, 58, 138, 0.35)",
                        strokeWidth: 0.4,
                        outline: "none",
                      },
                      hover: {
                        fill: "rgba(30, 58, 138, 0.18)",
                        outline: "none",
                      },
                      pressed: {
                        fill: "rgba(30, 58, 138, 0.20)",
                        outline: "none",
                      },
                    }}
                  />
                ))
              }
            </Geographies>

            {items.map((a) => {
              const c = COORDS[a.slug];
              if (!c) return null;
              const isHover = hover === a.slug;
              return (
                <Marker key={a.slug} coordinates={c}>
                  <Link href={`/apparitions/${a.slug}`}>
                    <g
                      onMouseEnter={() => setHover(a.slug)}
                      onMouseLeave={() => setHover(null)}
                      onFocus={() => setHover(a.slug)}
                      onBlur={() => setHover(null)}
                      tabIndex={0}
                      aria-label={`${a.title} — ${a.country}`}
                      style={{ cursor: "pointer", outline: "none" }}
                    >
                      <circle
                        r={isHover ? 12 : 8}
                        fill="#E5C07A"
                        fillOpacity="0.25"
                        style={{ transition: "all 0.3s" }}
                      />
                      <circle
                        r="6"
                        fill="none"
                        stroke="#E5C07A"
                        strokeWidth="1"
                        opacity={isHover ? 0 : 0.7}
                      >
                        <animate
                          attributeName="r"
                          from="3"
                          to="9"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          from="0.7"
                          to="0"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <circle
                        r={isHover ? 4 : 3}
                        fill="#E5C07A"
                        stroke="#FFFFFF"
                        strokeWidth="1"
                        style={{ transition: "all 0.3s" }}
                      />
                    </g>
                  </Link>
                </Marker>
              );
            })}
          </ZoomableGroup>
        </ComposableMap>

        {/* Tooltip */}
        {hovered && (
          <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-2 z-10 glass-card rounded-xl px-5 py-3 shadow-glass-lg">
            <p className="text-[10px] uppercase tracking-[0.25em] text-gold-deep font-semibold">
              {hovered.country}
            </p>
            <p className="font-serif uppercase text-lg text-marian-deep leading-tight mt-0.5 tracking-tight">
              {hovered.title}
            </p>
            <p className="text-xs text-charcoal/65 mt-0.5">{hovered.year}</p>
          </div>
        )}
      </div>

      <p className="text-center text-xs text-charcoal/50 mt-4 italic font-sans">
        Hover or focus a marker; click to read the account. Drag to pan, scroll to zoom.
      </p>
    </div>
  );
}
