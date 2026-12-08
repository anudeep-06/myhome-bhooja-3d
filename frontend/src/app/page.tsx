"use client";

import { useState } from "react";
import FloorView from "@/components/floor-view";
import dynamic from "next/dynamic";
import {
  ArrowUpRight, Building2, Mouse, RotateCcw,
  Layers3, MapPin
} from "lucide-react";

const BuildingScene = dynamic(
  () => import("@/components/building-scene"),
  {
    ssr: false,
    loading: () => <div className="loading">Loading 3D residence...</div>
  }
);

export default function Home() {
  const [floor, setFloor] = useState(6);
  const [sceneKey, setSceneKey] = useState(0);
  const [lighting, setLighting] = useState<"day" | "sunset" | "night">("day");

  return (
    <main>
      <header className="header">
        <div className="brand">
          <Building2 size={32} />
          <div>
            <strong>MY HOME</strong>
            <small>B H O O J A</small>
          </div>
        </div>
        <nav>
          <a href="#overview">Overview</a>
          <a href="#explore">Residences</a>
     <a href="#floor-view">Floor plans</a>
     <a href="#room-tour">Virtual tour</a>
     <a href="#booking" className="nav-booking">Book a viewing</a>
        </nav>
        <span className="location">
          <MapPin size={15} /> HITEC City, Hyderabad
        </span>
      </header><div style={{padding:"10px 6%",background:"#e7ebdf",fontSize:"12px",textAlign:"center"}}>Unofficial educational concept. Building, floor plans and availability are illustrative.</div>

      <section className="intro luxury-hero" id="overview">

  <div className="hero-content">

    <div className="eyebrow">
      LUXURY LIVING IN HITEC CITY
    </div>

    <h1>
      Where luxury meets<br />
      <em>the skyline.</em>
    </h1>

    <p>
      Discover a new perspective on elevated living.
      Explore residences, discover thoughtfully designed
      floor plans and step inside with immersive virtual tours.
    </p>

    <div className="hero-actions">

      <a href="#explore" className="primary">
        Explore residences <ArrowUpRight size={18} />
      </a>

      <a href="#room-tour" className="secondary-action">
        Experience 360° tours
      </a>

    </div>

    <div className="hero-caption">
      INTERACTIVE ARCHITECTURE / IMMERSIVE LIVING
    </div>

  </div>

  <figure className="hero-visual">

    <div
      className="hero-photo"
      role="img"
      aria-label="Representative contemporary residential architecture"
    />

    <div className="hero-image-caption">
      <small>THE ART OF ELEVATED LIVING</small>
      <h3>A new perspective.</h3>
      <span>Representative architecture</span>
    </div>

  </figure>

</section>

      <section className="stats">
        <div><strong>12</strong><span>Illustrative floors</span></div>
        <div><strong>48</strong><span>Demo residences</span></div>
        <div><strong>2 & 3</strong><span>Bedroom configurations</span></div>
        <div><strong>360°</strong><span>Virtual experience</span></div>
      </section>

      <section className="explore" id="explore">
        <div className="eyebrow">01 / THE RESIDENCES</div>
        <h2>Find your perspective.</h2>
        <p>Interact with the building or select a floor to explore.</p>

        <div className="explorer">
          <div className="scene">
            <BuildingScene
              key={sceneKey}
              selectedFloor={floor}
              lighting={lighting}
              onSelectFloor={setFloor}
            />
            <div className="scene-tag">
              <span className="live-dot" /> INTERACTIVE 3D MODEL
            </div>
            <button
              className="reset"
              aria-label="Reset camera"
              onClick={() => setSceneKey(v => v + 1)}
            >
              <RotateCcw size={19} />
            </button>
            <div className="lighting-controls">
  {(["day", "sunset", "night"] as const).map(mode => (
    <button
      key={mode}
      aria-pressed={lighting === mode}
      className={lighting === mode ? "light-mode active" : "light-mode"}
      onClick={() => setLighting(mode)}
    >
      {mode === "day" ? "Day" :
       mode === "sunset" ? "Sunset" : "Night"}
    </button>
  ))}
</div>
<div className="scene-help">
              <Mouse size={16} /> Drag to rotate · Scroll to zoom
            </div>
          </div>

          <aside className="panel">
            <Layers3 size={24} />
            <div className="eyebrow">SELECT YOUR LEVEL</div>
            <h3>Floor explorer</h3>
            <p>Choose a floor to highlight it on the building.</p>

            <div className="floor-grid">
              {Array.from({ length: 12 }, (_, i) => 12 - i).map(n => (
                <button
                  key={n}
                  aria-pressed={floor === n}
                  className={floor === n ? "floor active" : "floor"}
                  onClick={() => setFloor(n)}
                >
                  {String(n).padStart(2, "0")}
                </button>
              ))}
            </div>

            <div className="selection">
              <small>CURRENTLY EXPLORING</small>
              <h3>Floor {String(floor).padStart(2, "0")}</h3>
              <p>4 thoughtfully designed residences</p><a href="#floor-view" className="view-floor-link">Explore this floor &darr;</a>
            </div>
          </aside>
        </div>
      </section>

      <FloorView key={floor} floor={floor} />

      <footer>
        MY HOME BHOOJA — Unofficial assignment demo. Not affiliated with My Home Group.
      </footer>
    </main>
  );
}




