"use client";

import dynamic from "next/dynamic";
const RoomTour = dynamic(() => import("@/components/room-tour"), { ssr: false });
import BookingForm from "@/components/booking-form";
import type { Apartment } from "@/lib/apartments";
import {
  BedDouble, Bath, Sun, Maximize,
  ArrowUpRight, CalendarDays, Compass
} from "lucide-react";

function Room({
  x, y, w, h, fill
}: {
  x: number; y: number; w: number;
  h: number; fill: string;
}) {
  return (
    <rect x={x} y={y} width={w} height={h}
      fill={fill} stroke="#536357" strokeWidth="3" />
  );
}

function Bed({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <rect width="84" height="88" rx="5"
        fill="#d5c7ac" stroke="#8e826c" />
      <rect x="5" y="5" width="35" height="20" rx="4"
        fill="#fffdf7" stroke="#c2b9a6" />
      <rect x="44" y="5" width="35" height="20" rx="4"
        fill="#fffdf7" stroke="#c2b9a6" />
      <rect x="5" y="29" width="74" height="54" rx="3"
        fill="#b3c2ae" />
      <rect x="-23" y="5" width="18" height="20"
        fill="#b8a17f" />
      <rect x="89" y="5" width="18" height="20"
        fill="#b8a17f" />
    </g>
  );
}

function PlanDrawing({ apartment }: { apartment: Apartment }) {
  const count = apartment.bedrooms;
  const width = 792 / count;

  const balconyPositions = apartment.balconies === 3
    ? [0, 1, 2]
    : apartment.balconies === 2
      ? [0, count - 1]
      : [0];

  return (
    <svg
      viewBox="0 0 840 590"
      role="img"
      aria-label={`Apartment ${apartment.id} floor plan with attached bathrooms`}
      className="architectural-plan"
    >
      <rect width="840" height="590" fill="#faf9f4" />

      {Array.from({ length: count }, (_, i) => {
        const x = 24 + i * width;
        const bw = count === 3 ? 90 : 108;
        const bx = x + width - bw;
        const bedX = x + (width - bw - 84) / 2;
        const balcony = balconyPositions.includes(i);

        return (
          <g key={i}>

            {/* BEDROOM */}

            <Room x={x} y={82} w={width}
              h={236} fill="#e9e7db" />

            {/* PRIVATE BALCONY */}

            {balcony && (
              <g>
                <Room x={x} y={30}
                  w={width-bw} h={52}
                  fill="#dce8d6" />

                <text x={x+(width-bw)/2} y="60"
                  textAnchor="middle" fontSize="11"
                  fill="#36513e">
                  BALCONY
                </text>

                {[0, 1, 2].map(j => (
                  <circle key={j}
                    cx={x+12+j*13}
                    cy="42" r="4.5"
                    fill="#75966c" />
                ))}

                <path
                  d={`M${x+35} 82 h${width-bw-70}`}
                  stroke="#a8c4c7"
                  strokeWidth="6"
                />
              </g>
            )}

            {!balcony && (
              <path
                d={`M${x+35} 82 h${width-bw-70}`}
                stroke="#a8c4c7"
                strokeWidth="6"
              />
            )}

            {/* BED AND SIDE TABLES */}

            <Bed x={bedX} y={116} />

            {/* WARDROBE */}

            <rect x={x+12} y="240"
              width={width-bw-24}
              height="24"
              fill="#c1b196"
              stroke="#887d69" />

            {[1, 2, 3].map(j => (
              <line key={j}
                x1={x+12+(width-bw-24)*j/4}
                y1="240"
                x2={x+12+(width-bw-24)*j/4}
                y2="264"
                stroke="#887d69"
              />
            ))}

            <text x={x+(width-bw)/2}
              y="256" fontSize="9"
              textAnchor="middle"
              fill="#554d3f">
              WARDROBE
            </text>

            <text x={x+width/2}
              y="295"
              fontSize="12"
              fontWeight="600"
              textAnchor="middle"
              fill="#294637">
              {i === 0
                ? "MASTER BEDROOM"
                : `BEDROOM 0${i+1}`}
            </text>

            {/* ATTACHED BATHROOM */}

            <Room x={bx} y={82}
              w={bw} h={156}
              fill="#dce5e2" />

            {/* SHOWER AREA */}

            <rect x={bx+8} y="91"
              width={bw-16} height="43"
              rx="3" fill="#edf1ef"
              stroke="#93a39c" />

            <circle cx={bx+bw/2} cy="112"
              r="6" fill="#a2b5ae" />

            {/* TOILET */}

            <rect x={bx+bw/2-12}
              y="145" width="24"
              height="12" rx="2"
              fill="#fff"
              stroke="#93a39c" />

            <ellipse cx={bx+bw/2}
              cy="166" rx="12" ry="15"
              fill="#fff"
              stroke="#93a39c" />

            <ellipse cx={bx+bw/2}
              cy="166" rx="6" ry="9"
              fill="#e3eae7" />

            {/* WASH BASIN */}

            <rect x={bx+bw-30} y="188"
              width="22" height="20"
              rx="3" fill="#fff"
              stroke="#93a39c" />

            <ellipse cx={bx+bw-19}
              cy="197" rx="7" ry="5"
              fill="#dce5e2" />

            <text x={bx+bw/2} y="221"
              textAnchor="middle"
              fontSize="8"
              fontWeight="600"
              fill="#294637">
              ATTACHED BATH
            </text>

            {/* PRIVATE BATHROOM DOOR */}

            <path
              d={`M${bx} 197 v32`}
              stroke="#e9e7db"
              strokeWidth="6"
            />

            <path
              d={`M${bx} 229 h32`}
              stroke="#887d69"
              strokeWidth="1.5"
              fill="none"
            />

            <path
              d={`M${bx} 197 A32 32 0 0 1 ${bx+32} 229`}
              stroke="#887d69"
              strokeWidth="1"
              fill="none"
            />

          </g>
        );
      })}

      {/* CENTRAL PASSAGE */}

      <Room x={24} y={318}
        w={792} h={52}
        fill="#f1eee3" />

      <text x="420" y="349"
        textAnchor="middle"
        fontSize="11"
        letterSpacing="1"
        fill="#716f60">
        PASSAGE / FOYER
      </text>

      {/* BEDROOM ENTRANCES */}

      {Array.from({ length: count }, (_, i) => {
        const dx = 24+i*width+30;

        return (
          <g key={i}>
            <path
              d={`M${dx} 318 h34`}
              stroke="#f1eee3"
              strokeWidth="6"
            />
            <path
              d={`M${dx} 318 v-34`}
              stroke="#887d69"
              strokeWidth="1.5"
            />
            <path
              d={`M${dx} 284 A34 34 0 0 1 ${dx+34} 318`}
              fill="none"
              stroke="#887d69"
              strokeWidth="1"
            />
          </g>
        );
      })}

      {/* LIVING ROOM */}

      <Room x={24} y={370}
        w={440} h={178}
        fill="#e4e8db" />

      <rect x="45" y="389"
        width="200" height="36"
        rx="7"
        fill="#a3b79e"
        stroke="#71876d" />

      <rect x="45" y="389"
        width="36" height="116"
        rx="7"
        fill="#a3b79e"
        stroke="#71876d" />

      {[0, 1, 2].map(i => (
        <rect key={i}
          x={89+i*49} y="395"
          width="43" height="24"
          rx="4" fill="#c8d3c2" />
      ))}

      {/* CARPET AND COFFEE TABLE */}

      <rect x="105" y="440"
        width="175" height="70"
        rx="5" fill="#d6d2c5" />

      <ellipse cx="193" cy="475"
        rx="46" ry="23"
        fill="#b8a282" />

      {/* TV UNIT */}

      <rect x="380" y="402"
        width="28" height="105"
        rx="3" fill="#b7aa93" />

      <rect x="380" y="418"
        width="7" height="70"
        fill="#39443d" />

      <text x="244" y="532"
        textAnchor="middle"
        fontSize="13"
        fontWeight="600"
        fill="#294637">
        LIVING ROOM
      </text>

      {/* KITCHEN AND DINING */}

      <Room x={464} y={370}
        w={352} h={178}
        fill="#e9dfcd" />

      <rect x="478" y="383"
        width="324" height="28"
        fill="#b7aa93" />

      <rect x="774" y="411"
        width="28" height="106"
        fill="#b7aa93" />

      {/* KITCHEN SINK */}

      <rect x="500" y="389"
        width="43" height="16"
        rx="3" fill="#e6e7e1"
        stroke="#839084" />

      {/* STOVE */}

      {[0, 1, 2, 3].map(i => (
        <circle key={i}
          cx={650+(i%2)*14}
          cy={390+Math.floor(i/2)*12}
          r="4" fill="#454b46" />
      ))}

      {/* DINING TABLE */}

      <rect x="558" y="445"
        width="150" height="56"
        rx="8" fill="#c5ae8a" />

      {[0, 1, 2, 3, 4, 5].map(i => (
        <rect key={i}
          x={570+(i%3)*44}
          y={i<3 ? 430 : 506}
          width="30" height="11"
          rx="3" fill="#879b80" />
      ))}

      <text x="640" y="536"
        textAnchor="middle"
        fontSize="12"
        fontWeight="600"
        fill="#294637">
        KITCHEN / DINING
      </text>

      {/* LIVING AND KITCHEN ACCESS */}

      <path d="M290 370 h42 M490 370 h42"
        stroke="#f1eee3" strokeWidth="6" />

      {/* MAIN ENTRANCE */}

      <path d="M816 327 v34"
        stroke="#faf9f4"
        strokeWidth="6" />

      <text x="808" y="308"
        textAnchor="end"
        fontSize="10"
        fill="#88703e">
        MAIN ENTRY
      </text>

      <path d="M836 344 H818 M825 338 L818 344 L825 350"
        fill="none"
        stroke="#88703e"
        strokeWidth="2" />

      {/* EXTERNAL WINDOWS */}

      <path d="M135 548 h190 M550 548 h130"
        stroke="#a8c4c7"
        strokeWidth="6" />

      <text x="420" y="578"
        textAnchor="middle"
        fontSize="10"
        letterSpacing="2"
        fill="#657268">
        MY HOME BHOOJA / PRIVATE RESIDENCE PLAN
      </text>
    </svg>
  );
}

export default function ApartmentPlan({
  apartment
}: {
  apartment: Apartment;
}) {
  return (
    <>
      <section className="plan-section" id="apartment-plan">
        <div className="eyebrow">
          03 / INSIDE YOUR RESIDENCE
        </div>

        <h2>Designed around your life.</h2>

        <p className="plan-subtitle">
          Residence {apartment.id} - {apartment.type}
        </p>

        <div className="plan-layout">
          <div className="plan-drawing">
            <div className="blueprint-header">
              <span>RESIDENCE {apartment.id}</span>
              <span>FLOOR {apartment.floor}</span>
            </div>

            <div className="plan-scroll">
              <PlanDrawing apartment={apartment} />
            </div>

            <p className="blueprint-note">
              Illustrative architectural layout.
              Furniture and room sizes are conceptual.
              Not to scale.
            </p>
          </div>

          <aside className="plan-information">
            <span className={`availability ${
              apartment.available ? "yes" : "no"
            }`}>
              {apartment.available
                ? "Available for viewing"
                : "Currently reserved"}
            </span>

            <div className="eyebrow">YOUR RESIDENCE</div>
            <h3>{apartment.type}</h3>

            <div className="plan-stat">
              <Maximize size={20} />
              <strong>
                {apartment.area.toLocaleString()} sq ft
              </strong>
              <span>Total area</span>
            </div>

            <div className="plan-stat">
              <BedDouble size={20} />
              <strong>{apartment.bedrooms}</strong>
              <span>Bedrooms</span>
            </div>

            <div className="plan-stat">
              <Bath size={20} />
              <strong>{apartment.bathrooms}</strong>
              <span>Bathrooms</span>
            </div>

            <div className="plan-stat">
              <Sun size={20} />
              <strong>{apartment.balconies}</strong>
              <span>Balconies</span>
            </div>

            <div className="plan-stat">
              <Compass size={20} />
              <strong>{apartment.facing}</strong>
              <span>Facing</span>
            </div>

            {apartment.available ? (
              <a href="#booking" className="primary book-button">
                <CalendarDays size={18} />
                Book a viewing
                <ArrowUpRight size={18} />
              </a>
            ) : (
              <button disabled className="book-button unavailable-button">
                Residence reserved
              </button>
            )}
          </aside>
        </div>
      </section>

      <RoomTour />

<section className="booking-section" id="booking">
        <div className="eyebrow">PRIVATE VIEWING</div>
        <h2>Experience it for yourself.</h2>

        <p>
          Your selected residence: {apartment.id}
          {" - "}{apartment.type}
        </p>

        {!apartment.available && (
          <p>Please select an available residence to book.</p>
        )}

        <p className="blueprint-note">Demo viewing request only. Not sent to My Home Group.</p><BookingForm key={apartment.id} apartment={apartment} />
      </section>
    </>
  );
}




