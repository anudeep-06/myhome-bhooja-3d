"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

type Lighting = "day" | "sunset" | "night";

type Props = {
  selectedFloor: number;
  onSelectFloor: (floor: number) => void;
  lighting?: Lighting;
};

const settings = {
  day: {
    sky: "#e4ebe6",
    sunlight: "#fff8e9",
    ambient: 1.5,
    intensity: 2.8,
    glass: "#45666d"
  },
  sunset: {
    sky: "#e9b9a1",
    sunlight: "#ffad65",
    ambient: 0.9,
    intensity: 2.5,
    glass: "#71645b"
  },
  night: {
    sky: "#142132",
    sunlight: "#8cafff",
    ambient: 0.45,
    intensity: 1.1,
    glass: "#263c50"
  }
};

function Block({
  position,
  size,
  color,
  metalness = 0,
  glow = "#000000",
  strength = 0
}: {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  metalness?: number;
  glow?: string;
  strength?: number;
}) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={0.45}
        emissive={glow}
        emissiveIntensity={strength}
      />
    </mesh>
  );
}

function Tree({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0.15, z]}>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.07, 0.11, 1, 8]} />
        <meshStandardMaterial color="#70513b" />
      </mesh>
      <mesh position={[0, 1.2, 0]} castShadow>
        <icosahedronGeometry args={[0.52, 2]} />
        <meshStandardMaterial color="#58764b" />
      </mesh>
      <mesh position={[0.25, 1.05, 0.15]}>
        <icosahedronGeometry args={[0.35, 1]} />
        <meshStandardMaterial color="#73905c" />
      </mesh>
    </group>
  );
}

function Tower({
  selectedFloor,
  onSelectFloor,
  lighting = "day"
}: Props) {

  const night = lighting === "night";
  const glass = settings[lighting].glass;

  return (
    <group>

      <Block position={[0,-0.22,0]}
        size={[11,0.35,10]} color="#b9c1ad" />

      <Block position={[0,0.02,0]}
        size={[6.8,0.3,5.8]} color="#c9c2b4" />

      <Block position={[0,0.35,0]}
        size={[5.4,0.45,4.2]} color="#817f73" />

      {Array.from({length:12}, (_,i) => {

        const floor = i + 1;
        const active = selectedFloor === floor;
        const concrete = active ? "#dfb65e" : "#e6dfd0";

        return (
          <group
            key={floor}
            position={[0,0.95+i*0.85,0]}
            onClick={e => {
              e.stopPropagation();
              if (e.delta < 5) onSelectFloor(floor);
            }}
          >

            <Block position={[0,0,0]}
              size={[5,0.73,3.8]}
              color={concrete}
              glow={active ? "#a57823" : "#000000"}
              strength={active ? 0.4 : 0} />

            <Block position={[0,-0.4,0]}
              size={[5.35,0.12,4.1]}
              color={concrete} />

            {[-1,1].map(side => (
              <group key={side}>

                {[-1.8,-0.6,0.6,1.8].map((x,j) => {

                  const lit = night && (floor+j)%3 !== 0;

                  return (
                    <Block key={x}
                      position={[x,0.02,side*1.92]}
                      size={[0.98,0.61,0.05]}
                      color={lit ? "#e8c184" : glass}
                      metalness={0.25}
                      glow={lit ? "#ffc16c" : "#000000"}
                      strength={lit ? 1.1 : 0} />
                  );
                })}

                {[-1.2,1.2].map(x => (
                  <group key={x}>

                    <Block
                      position={[x,-0.35,side*2.23]}
                      size={[2.15,0.12,0.85]}
                      color={concrete} />

                    <Block
                      position={[x,-0.08,side*2.63]}
                      size={[2.1,0.4,0.05]}
                      color={active ? "#ba934c" : "#8ca5a8"}
                      metalness={0.35} />

                    <Block
                      position={[x,0.15,side*2.63]}
                      size={[2.15,0.04,0.07]}
                      color="#d8d6c8" />

                  </group>
                ))}

                {[-1.2,0,1.2].map((z,j) => (
                  <Block key={z}
                    position={[side*2.52,0.03,z]}
                    size={[0.05,0.6,0.93]}
                    color={night && (i+j)%2===0
                      ? "#e8c184" : glass}
                    glow={night && (i+j)%2===0
                      ? "#ffbe65" : "#000000"}
                    strength={night && (i+j)%2===0
                      ? 0.8 : 0} />
                ))}

                {[-2.46,0,2.46].map(x => (
                  <Block key={x}
                    position={[x,0,side*1.97]}
                    size={[0.11,0.79,0.13]}
                    color={concrete} />
                ))}

              </group>
            ))}

          </group>
        );
      })}

      {/* Rooftop terrace */}

      <Block position={[0,10.84,0]}
        size={[5.6,0.24,4.5]} color="#ddd5c4" />

      <Block position={[0,11.22,0]}
        size={[2.1,0.6,1.6]} color="#a6a89c" />

      {[-1,1].map(side => (
        <group key={side}>
          <Block position={[0,11.05,side*2.2]}
            size={[5.6,0.25,0.12]} color="#a4b4ae" />

          <Block position={[side*2.74,11.05,0]}
            size={[0.12,0.25,4.5]} color="#a4b4ae" />
        </group>
      ))}

      {/* Landscaped grounds */}

      {[-4.3,4.3].map(x =>
        [-3.7,0,3.7].map(z => (
          <Tree key={`${x}-${z}`} x={x} z={z} />
        ))
      )}

      <Block position={[0,0.01,3.9]}
        size={[1.8,0.08,2.4]} color="#ded9cd" />

      <Block position={[-3.4,0.04,2.9]}
        size={[1.2,0.16,2.4]} color="#7c9866" />

      <Block position={[3.4,0.04,2.9]}
        size={[1.2,0.16,2.4]} color="#7c9866" />

      {/* Reflecting pool */}

      <Block position={[0,0.04,-3.8]}
        size={[3.4,0.12,1.5]} color="#648e99"
        metalness={0.4} />

    </group>
  );
}

export default function BuildingScene(props: Props) {

  const lighting = props.lighting || "day";
  const theme = settings[lighting];

  return (
    <Canvas
      shadows
      dpr={[1,1.5]}
      camera={{
        position:[13,11,17],
        fov:42
      }}
      fallback={<p>WebGL is unavailable.</p>}
    >

      <color attach="background" args={[theme.sky]} />

      <ambientLight intensity={theme.ambient} />

      <directionalLight
        position={lighting==="sunset"
          ? [-12,8,5]
          : [10,20,8]}
        color={theme.sunlight}
        intensity={theme.intensity}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={14}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0005}
      />

      <hemisphereLight
        args={["#dbe8ef","#81856b",0.5]}
      />

      <Tower {...props} />

      <mesh
        rotation={[-Math.PI/2,0,0]}
        position={[0,-0.41,0]}
        receiveShadow
      >
        <planeGeometry args={[100,100]} />
        <meshStandardMaterial color={theme.sky} />
      </mesh>

      <OrbitControls
        target={[0,5.4,0]}
        enableDamping
        enablePan={false}
        minDistance={11}
        maxDistance={38}
        maxPolarAngle={Math.PI/2.05}
      />

    </Canvas>
  );
}
