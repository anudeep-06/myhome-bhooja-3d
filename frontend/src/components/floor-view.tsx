"use client";

import { useState } from "react";
import ApartmentPlan from "@/components/apartment-plan";
import {
  BedDouble, Bath, Maximize, Sun,
  Compass, Building2, ArrowUpRight
} from "lucide-react";
import { getApartments } from "@/lib/apartments";

export default function FloorView({ floor }: { floor: number }) {
  const apartments = getApartments(floor);
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  const active = apartments[hovered ?? selected];
  const availableCount = apartments.filter(a => a.available).length;

  return (
    <section className="floor-section" id="floor-view">
      <div className="eyebrow">02 / EXPLORE YOUR FLOOR</div>

      <div className="floor-heading">
        <div>
          <h2>A closer look at Floor {String(floor).padStart(2, "0")}.</h2>
          <p>Select a residence to discover its unique features.</p>
        </div>
        <span className="available-count">
          {availableCount} of 4 available
        </span>
      </div>

      <div className="floor-layout">
        <div className="floor-blueprint">
          <div className="blueprint-header">
            <span>LEVEL {String(floor).padStart(2, "0")} / FLOOR PLAN</span>
            <Compass size={24} />
          </div>

          <div className="blueprint-grid">
            {apartments.map((apt, index) => (
              <button
                key={apt.id}
                className={`apartment-tile tile-${index}
                  ${apt.available ? "available" : "reserved"}
                  ${active.index === index ? "highlighted" : ""}`}
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(index)}
                onBlur={() => setHovered(null)}
                onClick={() => {
                  setSelected(index);
                  setHovered(null);
                }}
                aria-pressed={selected === index}
                aria-label={`Apartment ${apt.id}, ${apt.type}, ${apt.available ? "Available" : "Reserved"}`}
              >
                <div className="balcony-strip" />
                <span className="unit-number">{apt.id}</span>
                <strong>{apt.type}</strong>
                <small>{apt.area.toLocaleString()} sq ft</small>
                <span className="tile-status">
                  {apt.available ? "Available" : "Reserved"}
                </span>
                <ArrowUpRight size={15} className="tile-arrow" />
              </button>
            ))}

            <div className="building-core">
              <div className="lift">
                <Building2 size={22} />
                <span>LIFTS</span>
              </div>

              <div className="lobby">LOBBY</div>

              <div className="staircase">
                {Array.from({ length: 9 }, (_, i) => (
                  <div key={i} />
                ))}
              </div>

              <small>STAIRS</small>
            </div>
          </div>

          <div className="floor-legend">
            <span><i className="legend-available" /> Available</span>
            <span><i className="legend-reserved" /> Reserved</span>
            <span><i className="legend-selected" /> Highlighted</span>
          </div>

          <p className="blueprint-note">
            Conceptual floor layout - not to scale
          </p>
        </div>

        <aside className="apartment-detail" aria-live="polite">
          <span className={`availability ${active.available ? "yes" : "no"}`}>
            {active.available ? "Available for viewing" : "Currently reserved"}
          </span>

          <div className="eyebrow">RESIDENCE {active.id}</div>
          <h3>{active.type}</h3>
          <p>
            Thoughtfully designed living spaces with a
            {` ${active.facing.toLowerCase()} `}
            orientation.
          </p>

          <div className="apartment-area">
            <Maximize size={22} />
            <strong>{active.area.toLocaleString()}</strong>
            <span>sq ft</span>
          </div>

          <div className="unit-features">
            <div>
              <BedDouble size={23} />
              <strong>{active.bedrooms}</strong>
              <span>Bedrooms</span>
            </div>
            <div>
              <Bath size={23} />
              <strong>{active.bathrooms}</strong>
              <span>Bathrooms</span>
            </div>
            <div>
              <Sun size={23} />
              <strong>{active.balconies}</strong>
              <span>Balconies</span>
            </div>
            <div>
              <Compass size={23} />
              <strong>{active.facing}</strong>
              <span>Orientation</span>
            </div>
          </div>

          <div className="unit-reference">
            Floor {floor} / Apartment {active.id}
          </div>
        <a href="#apartment-plan" className="view-floor-link">View selected apartment {apartments[selected].id} &darr;</a>
        </aside>
      </div>
    <ApartmentPlan apartment={apartments[selected]} />
    </section>
  );
}


