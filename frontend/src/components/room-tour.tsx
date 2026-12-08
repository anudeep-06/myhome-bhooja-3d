"use client";

import { useEffect, useRef, useState } from "react";


import * as THREE from "three";
import {
  Sofa, BedDouble, RotateCcw, Move,
  Compass, ZoomIn, ZoomOut
} from "lucide-react";

const rooms = [
  {
    name: "Living & Dining",
    image: "/tours/living.webp",
    description: "Explore an inviting living space with natural light, a dining area and balcony views.",
    yaw: -2.3
  },
  {
    name: "Master Bedroom",
    image: "/tours/bedroom.webp",
    description: "Discover a comfortable private retreat with elegant furnishings and soft lighting.",
    yaw: 0
  }
];

function PanoramaCanvas({
  image, yaw, pitch, zoom
}: {
  image: string;
  yaw: number;
  pitch: number;
  zoom: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const engine = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    material: THREE.MeshBasicMaterial;
    sphere: THREE.Mesh;
  } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.parentElement) return;

    const parent = canvas.parentElement;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 1.5)
    );

    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#26352c");

    const camera = new THREE.PerspectiveCamera(
      75, 1, 0.1, 100
    );

    camera.position.set(0, 0, 0);

    const geometry = new THREE.SphereGeometry(
      10, 64, 40
    );

    geometry.scale(-1, 1, 1);

    const material = new THREE.MeshBasicMaterial({
      toneMapped: false
    });

    const sphere = new THREE.Mesh(geometry, material);
    sphere.visible = false;
    scene.add(sphere);

    engine.current = {
      renderer, scene, camera, material, sphere
    };

    function resize() {
      const width = Math.max(parent.clientWidth, 1);
      const height = Math.max(parent.clientHeight, 1);

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(parent);

    resize();

    return () => {
      observer.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      engine.current = null;
    };
  }, []);

  useEffect(() => {
    const current = engine.current;
    if (!current) return;

    let cancelled = false;

    const texture = new THREE.TextureLoader().load(
      image,
      loaded => {
        if (cancelled) {
          loaded.dispose();
          return;
        }

        loaded.colorSpace = THREE.SRGBColorSpace;

        current.material.map = loaded;
        current.material.needsUpdate = true;
        current.sphere.visible = true;

        current.renderer.render(
          current.scene,
          current.camera
        );
      }
    );

    return () => {
      cancelled = true;
      current.material.map = null;
      current.material.needsUpdate = true;
      current.sphere.visible = false;
      texture.dispose();
    };
  }, [image]);

  useEffect(() => {
    const current = engine.current;
    if (!current) return;

    current.camera.rotation.set(
      pitch, yaw, 0, "YXZ"
    );

    current.camera.zoom = zoom;
    current.camera.updateProjectionMatrix();

    current.renderer.render(
      current.scene,
      current.camera
    );
  }, [yaw, pitch, zoom]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        touchAction: "none"
      }}
    />
  );
}

export default function RoomTour() {
  const [room, setRoom] = useState(0);
  const [yaw, setYaw] = useState(rooms[0].yaw);
  const [pitch, setPitch] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [dragging, setDragging] = useState(false);

  const pointer = useRef<{
    id: number; x: number; y: number;
  } | null>(null);

  const active = rooms[room];

  function resetView(index = room) {
    setYaw(rooms[index].yaw);
    setPitch(0);
    setZoom(1);
  }

  function switchRoom(index: number) {
    setRoom(index);
    resetView(index);
  }

  function look(dx: number, dy: number) {
    setYaw(value => (value + dx * 0.006) % (Math.PI * 2));

    setPitch(value =>
      Math.max(-1.48, Math.min(1.48, value + dy * 0.006))
    );
  }

  return (
    <section className="tour-section" id="room-tour">
      <div className="eyebrow">
        04 / IMMERSIVE EXPERIENCE
      </div>

      <h2>Step inside your future home.</h2>

      <p className="tour-subtitle">
        Look around from every angle with our interactive
        360-degree interior experience.
      </p>

      <div className="tour-card">

        <div className="tour-toolbar">
          <div className="room-tabs">
            {rooms.map((item, index) => (
              <button
                key={item.name}
                className={`room-tab ${room === index ? "selected" : ""}`}
                aria-pressed={room === index}
                onClick={() => switchRoom(index)}
              >
                {index === 0
                  ? <Sofa size={19} />
                  : <BedDouble size={19} />}
                {item.name}
              </button>
            ))}
          </div>

          <span className="tour-indicator">
            <Compass size={17} />
            360° VIRTUAL TOUR
          </span>
        </div>

        <div className="tour-viewport">

          <div
            className={`panorama-canvas ${dragging ? "dragging" : ""}`}
            role="region"
            aria-label={`${active.name} panoramic viewer. Drag or use arrow keys to look around.`}
            tabIndex={0}

            onPointerDown={e => {
              if (pointer.current || e.button !== 0) return;

              e.currentTarget.focus({ preventScroll: true });
              e.currentTarget.setPointerCapture(e.pointerId);

              pointer.current = {
                id: e.pointerId,
                x: e.clientX,
                y: e.clientY
              };

              setDragging(true);
            }}

            onPointerMove={e => {
              if (pointer.current?.id !== e.pointerId) return;

              look(
                e.clientX - pointer.current.x,
                e.clientY - pointer.current.y
              );

              pointer.current.x = e.clientX;
              pointer.current.y = e.clientY;
            }}

            onPointerUp={e => {
              if (pointer.current?.id !== e.pointerId) return;
              pointer.current = null;
              setDragging(false);
            }}

            onPointerCancel={() => {
              pointer.current = null;
              setDragging(false);
            }}

            onLostPointerCapture={() => {
              pointer.current = null;
              setDragging(false);
            }}

            onKeyDown={e => {
              const directions: Record<string, [number, number]> = {
                ArrowLeft: [50, 0],
                ArrowRight: [-50, 0],
                ArrowUp: [0, 50],
                ArrowDown: [0, -50]
              };

              const direction = directions[e.key];

              if (direction) {
                e.preventDefault();
                look(...direction);
              }
            }}
          >
            <PanoramaCanvas
              image={active.image}
              yaw={yaw}
              pitch={pitch}
              zoom={zoom}
            />
          </div>

          <div className="tour-room-label">
            <small>NOW EXPLORING</small>
            <strong>{active.name}</strong>
          </div>

          <div className="tour-controls">
            <button
              aria-label="Zoom in"
              title="Zoom in"
              disabled={zoom >= 2}
              onClick={() =>
                setZoom(v => Math.min(2, v + 0.25))
              }
            >
              <ZoomIn size={21} />
            </button>

            <button
              aria-label="Zoom out"
              title="Zoom out"
              disabled={zoom <= 0.75}
              onClick={() =>
                setZoom(v => Math.max(0.75, v - 0.25))
              }
            >
              <ZoomOut size={21} />
            </button>

            <button
              aria-label="Reset view"
              title="Reset view"
              onClick={() => resetView()}
            >
              <RotateCcw size={21} />
            </button>
          </div>

          <div className="tour-instructions">
            <Move size={17} />
            Drag or swipe to look around
          </div>
        </div>

        <div className="tour-description">
          <div>
            <h3>{active.name}</h3>
            <p>{active.description}</p>
          </div>

          <span className="tour-counter">
            0{room + 1} / 02
          </span>
        </div>
      </div>

      <p className="blueprint-note">
        Representative interiors for demonstration.
        Panoramas by Greg Zaal, Poly Haven, CC0.
      </p>
    </section>
  );
}



