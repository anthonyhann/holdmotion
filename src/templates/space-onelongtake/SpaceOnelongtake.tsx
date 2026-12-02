import {Environment, PerspectiveCamera} from "@react-three/drei";
import {ThreeCanvas} from "@remotion/three";
import {BackSide} from "three";
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from "remotion";
import {CaptionLayer} from "../../components/CaptionLayer";
import {TypeLockup} from "../../components/TypeLockup";
import type {SpaceOnelongtakeProps} from "../../content/schemas";
import {useHoldFont} from "../../fonts";
import {text} from "../../text";
import {tokens} from "../../tokens";
import {
  CAMERA_FOV,
  cameraPositionAt,
  lookQuaternion,
  lookTargetAt,
  titleShiftAt,
} from "./path.ts";

const Gate = () => {
  return (
    <group position={[1.55, 0, 0]}>
      <mesh position={[-1.55, -0.04, -1]}>
        <boxGeometry args={[16, 0.08, 22]} />
        <meshStandardMaterial
          color={tokens.color.line}
          roughness={1}
          metalness={0}
        />
      </mesh>
      <mesh position={[-0.82, 0.72, 0]}>
        <boxGeometry args={[0.16, 1.44, 0.16]} />
        <meshStandardMaterial
          color={tokens.color.mist}
          roughness={1}
          metalness={0}
        />
      </mesh>
      <mesh position={[0.82, 0.72, 0]}>
        <boxGeometry args={[0.16, 1.44, 0.16]} />
        <meshStandardMaterial
          color={tokens.color.mist}
          roughness={1}
          metalness={0}
        />
      </mesh>
      <mesh position={[0, 1.52, 0]}>
        <boxGeometry args={[1.8, 0.16, 0.16]} />
        <meshStandardMaterial
          color={tokens.color.mist}
          roughness={1}
          metalness={0}
        />
      </mesh>
    </group>
  );
};

/** One continuous camera. No sequence cut. Geometry stays fixed. */
export const SpaceOnelongtake = ({
  eyebrow,
  index,
  title,
  emphasis,
  gloss,
  points,
  caption,
}: SpaceOnelongtakeProps) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  useHoldFont();
  const position = cameraPositionAt(frame);
  const lookTarget = lookTargetAt(frame);
  const quaternion = lookQuaternion(position, lookTarget);
  return (
    <AbsoluteFill
      style={{
        backgroundColor: tokens.color.field,
        fontFamily: tokens.fontFamily,
        fontSynthesis: "none",
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        camera={{
          fov: CAMERA_FOV,
          position: [position.x, position.y, position.z],
        }}
        style={{
          position: "absolute",
          backgroundColor: tokens.color.field,
        }}
      >
        <PerspectiveCamera
          makeDefault
          fov={CAMERA_FOV}
          position={[position.x, position.y, position.z]}
          quaternion={quaternion}
        />
        <Environment frames={1} background={false} environmentIntensity={1.35}>
          <mesh scale={16}>
            <sphereGeometry args={[1, 12, 12]} />
            <meshBasicMaterial color={tokens.color.quiet} side={BackSide} />
          </mesh>
          <mesh position={[1.2, 4.5, 2]}>
            <boxGeometry args={[8, 3, 0.2]} />
            <meshBasicMaterial color={tokens.color.glint} />
          </mesh>
        </Environment>
        <Gate />
      </ThreeCanvas>
      <div
        style={{
          position: "absolute",
          left: tokens.safe.x,
          right: tokens.safe.x,
          top: tokens.safe.top,
          bottom: tokens.safe.bottom,
        }}
      >
        <TypeLockup
          eyebrow={eyebrow}
          index={index}
          title={title}
          emphasis={emphasis}
          gloss={gloss}
          shift={titleShiftAt(frame)}
        />
        <div style={{marginTop: 36, maxWidth: tokens.measure}}>
          {points.map((point) => (
            <div
              key={point}
              style={{
                borderTop: `${tokens.hairline}px solid ${tokens.color.line}`,
                minHeight: 64,
                display: "flex",
                alignItems: "center",
              }}
            >
              <span
                style={text(
                  tokens.type.list,
                  tokens.type.listWeight,
                  tokens.color.glint,
                  1.3,
                )}
              >
                {point}
              </span>
            </div>
          ))}
          <div
            style={{
              borderTop: `${tokens.hairline}px solid ${tokens.color.line}`,
            }}
          />
        </div>
      </div>
      <CaptionLayer text={caption} />
    </AbsoluteFill>
  );
};
