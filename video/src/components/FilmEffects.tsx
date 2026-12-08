import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONTS, PALETTE } from '../theme';

/**
 * Movie-style 2.39:1 Anamorphic Letterbox Bars
 */
export const AnamorphicLetterbox: React.FC<{
  barHeight?: number;
  fadeInFrames?: number;
}> = ({ barHeight = 106, fadeInFrames = 24 }) => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [0, fadeInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const eased = reveal * reveal * (3 - 2 * reveal);
  const currentHeight = interpolate(eased, [0, 1], [176, barHeight]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 80 }}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: currentHeight,
          backgroundColor: '#050809',
          borderBottom: '1px solid rgba(142, 161, 132, 0.24)',
          boxShadow: '0 14px 42px rgba(0, 0, 0, 0.72)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: currentHeight,
          backgroundColor: '#050809',
          borderTop: '1px solid rgba(142, 161, 132, 0.24)',
          boxShadow: '0 -14px 42px rgba(0, 0, 0, 0.72)',
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Cinema Film Color Grade + Halation + Teal/Amber Split-Tone + Vignette + 35mm Grain
 */
export const FilmGradeOverlay: React.FC<{
  grainOpacity?: number;
  warmth?: number;
}> = ({ grainOpacity = 0.085, warmth = 0.18 }) => {
  const frame = useCurrentFrame();
  const seed = (frame * 17) % 120;
  const shiftX = ((frame * 37) % 44) - 22;
  const shiftY = ((frame * 53) % 44) - 22;
  // Subtle organic 24/30fps projector exposure flicker
  const flicker =
    0.025 * (0.5 + 0.5 * Math.sin(frame * 0.93) * Math.cos(frame * 0.41));

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 65 }}>
      {/* Teal-Spruce Shadow Lift + Warm Amber Halation Highlight Split-Tone */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 78% 20%, rgba(217, 167, 106, ${warmth}) 0%, transparent 50%), radial-gradient(circle at 18% 82%, rgba(16, 54, 52, 0.34) 0%, transparent 60%), linear-gradient(180deg, rgba(14, 34, 33, 0.16) 0%, transparent 35%, rgba(10, 18, 18, 0.22) 100%)`,
          mixBlendMode: 'screen',
        }}
      />

      {/* Subtle Warm Film Halation Bloom */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 65% 38%, rgba(217, 167, 106, 0.09) 0%, rgba(142, 161, 132, 0.05) 36%, transparent 68%)',
          mixBlendMode: 'color-dodge',
        }}
      />

      {/* Deep Cinematic Oval Vignette */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, transparent 48%, rgba(4, 7, 8, 0.72) 100%)',
        }}
      />

      {/* Gentle Analog Gate Flicker */}
      <AbsoluteFill
        style={{
          backgroundColor: `rgba(217, 167, 106, ${flicker})`,
          mixBlendMode: 'soft-light',
        }}
      />

      {/* 35mm Organic Film Grain using SVG Turbulence */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: 'absolute',
          inset: -40,
          width: 'calc(100% + 80px)',
          height: 'calc(100% + 80px)',
          opacity: grainOpacity,
          mixBlendMode: 'overlay',
          transform: `translate(${shiftX}px, ${shiftY}px)`,
        }}
      >
        <filter id={`film-grain-${seed}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves={2}
            seed={seed}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#film-grain-${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

const BOKEH_PARTICLES = [
  { x: 12, y: 24, size: 110, speedX: 0.18, speedY: -0.09, warm: true, op: 0.12 },
  { x: 26, y: 72, size: 70, speedX: 0.12, speedY: -0.14, warm: false, op: 0.11 },
  { x: 42, y: 32, size: 140, speedX: -0.08, speedY: 0.07, warm: true, op: 0.08 },
  { x: 58, y: 78, size: 84, speedX: 0.14, speedY: -0.11, warm: false, op: 0.12 },
  { x: 74, y: 26, size: 120, speedX: -0.12, speedY: 0.1, warm: true, op: 0.11 },
  { x: 86, y: 66, size: 64, speedX: -0.16, speedY: -0.08, warm: false, op: 0.13 },
  { x: 19, y: 50, size: 42, speedX: 0.22, speedY: -0.06, warm: true, op: 0.14 },
  { x: 64, y: 44, size: 48, speedX: -0.14, speedY: -0.12, warm: true, op: 0.11 },
  { x: 91, y: 34, size: 92, speedX: -0.1, speedY: 0.08, warm: false, op: 0.1 },
];

/**
 * Soft Out-of-Focus Cinema Dust Motes / Anamorphic Bokeh
 */
export const AtmosphericBokeh: React.FC<{ intensity?: number }> = ({
  intensity = 1,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 55, overflow: 'hidden' }}>
      {BOKEH_PARTICLES.map((p, idx) => {
        const dx = Math.sin(frame * 0.015 + idx) * 28 + frame * p.speedX * 0.4;
        const dy = Math.cos(frame * 0.013 + idx * 1.4) * 22 + frame * p.speedY * 0.35;
        const pulse = 0.72 + 0.28 * Math.sin(frame * 0.04 + idx * 2.1);
        const color = p.warm
          ? 'rgba(217, 167, 106, 0.85)'
          : 'rgba(168, 188, 158, 0.85)';

        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              opacity: p.op * pulse * intensity,
              transform: `translate(${dx}px, ${dy}px)`,
              background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
              filter: `blur(${Math.round(p.size * 0.22)}px)`,
              mixBlendMode: 'screen',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * Anamorphic Horizontal Lens Flare Sweep
 */
export const AnamorphicFlare: React.FC<{
  triggerFrame: number;
  duration?: number;
  yPercent?: number;
  color?: string;
}> = ({
  triggerFrame,
  duration = 28,
  yPercent = 48,
  color = 'rgba(178, 195, 196, 0.68)',
}) => {
  const frame = useCurrentFrame();
  const rel = frame - triggerFrame;
  if (rel < 0 || rel > duration) return null;

  const progress = rel / duration;
  const opacity = Math.sin(progress * Math.PI) * 0.88;
  const translateX = interpolate(progress, [0, 1], [-480, 480]);
  const scaleX = interpolate(Math.sin(progress * Math.PI), [0, 1], [0.6, 1.4]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 70, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          top: `${yPercent}%`,
          left: '50%',
          width: 1440,
          height: 4,
          marginLeft: -720,
          marginTop: -2,
          opacity,
          transform: `translateX(${translateX}px) scaleX(${scaleX})`,
          background: `linear-gradient(90deg, transparent 0%, ${color} 35%, #EFF3F2 50%, rgba(217, 167, 106, 0.75) 65%, transparent 100%)`,
          filter: 'blur(2px)',
          boxShadow: `0 0 38px 9px ${color}`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: `${yPercent}%`,
          left: '50%',
          width: 540,
          height: 130,
          marginLeft: -270,
          marginTop: -65,
          opacity: opacity * 0.45,
          transform: `translateX(${translateX * 0.7}px)`,
          background:
            'radial-gradient(ellipse at center, rgba(217, 167, 106, 0.55) 0%, transparent 70%)',
          filter: 'blur(24px)',
          mixBlendMode: 'screen',
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Film Burn / Warm Light Leak Transition
 */
export const LightLeakFlash: React.FC<{
  triggerFrame: number;
  duration?: number;
}> = ({ triggerFrame, duration = 20 }) => {
  const frame = useCurrentFrame();
  const rel = frame - triggerFrame;
  if (rel < 0 || rel > duration) return null;

  const progress = rel / duration;
  const opacity = Math.sin(progress * Math.PI) * 0.62;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        zIndex: 75,
        opacity,
        mixBlendMode: 'screen',
        background:
          'radial-gradient(circle at 22% 35%, rgba(217, 167, 106, 0.88) 0%, rgba(142, 161, 132, 0.48) 38%, transparent 74%)',
      }}
    />
  );
};

/**
 * Chromatic Aberration Edge Pulse on Cinema Cuts
 */
export const ChromaticCutPulse: React.FC<{
  triggerFrame: number;
  duration?: number;
}> = ({ triggerFrame, duration = 12 }) => {
  const frame = useCurrentFrame();
  const rel = frame - triggerFrame;
  if (rel < 0 || rel > duration) return null;

  const progress = rel / duration;
  const strength = Math.sin(progress * Math.PI);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 74, overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          boxShadow: `inset ${Math.round(14 * strength)}px 0 ${Math.round(
            28 * strength
          )}px rgba(217, 120, 90, ${0.26 * strength}), inset ${-Math.round(
            14 * strength
          )}px 0 ${Math.round(28 * strength)}px rgba(105, 196, 196, ${
            0.26 * strength
          })`,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Crisp White/Amber Camera Shutter Flash
 */
export const CameraShutterFlash: React.FC<{
  triggerFrame: number;
  duration?: number;
}> = ({ triggerFrame, duration = 10 }) => {
  const frame = useCurrentFrame();
  const rel = frame - triggerFrame;
  if (rel < 0 || rel > duration) return null;

  const opacity = interpolate(rel, [0, 2, duration], [0, 0.42, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        zIndex: 76,
        backgroundColor: '#EFF3F2',
        opacity,
        mixBlendMode: 'screen',
      }}
    />
  );
};

/**
 * Authentic 35mm Cinema Countdown Leader (03 -> 02 -> 01)
 */
export const FilmLeaderCountdown: React.FC<{
  endFrame?: number;
}> = ({ endFrame = 58 }) => {
  const frame = useCurrentFrame();
  if (frame >= endFrame) return null;

  const opacity = interpolate(frame, [0, 8, endFrame - 12, endFrame], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const countdownNum = frame < 18 ? '03' : frame < 36 ? '02' : '01';
  const localBeat = frame % 18;
  const sweepAngle = (localBeat / 18) * 360;
  const sprocketsOffset = (frame * 14) % 72;
  const scratchX1 = 360 + ((frame * 193) % 1200);
  const scratchOpacity = frame % 5 === 0 ? 0.16 : 0.05;

  return (
    <AbsoluteFill
      style={{
        opacity,
        alignItems: 'center',
        justifyContent: 'center',
        background:
          'radial-gradient(circle at 50% 50%, #172324 0%, #080C0D 78%)',
      }}
    >
      {/* Left & Right 35mm Film Sprocket Perforations */}
      {[36, 1852].map((leftPos, sideIdx) => (
        <div
          key={sideIdx}
          style={{
            position: 'absolute',
            top: -72 + sprocketsOffset,
            bottom: -72,
            left: leftPos,
            width: 32,
            display: 'flex',
            flexDirection: 'column',
            gap: 36,
            opacity: 0.28,
          }}
        >
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: 32,
                height: 36,
                borderRadius: 6,
                border: '1.5px solid rgba(168, 188, 158, 0.55)',
                backgroundColor: 'rgba(5, 8, 9, 0.85)',
              }}
            />
          ))}
        </div>
      ))}

      {/* Subtle Vertical 35mm Hairline Scratch */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: scratchX1,
          width: 1,
          backgroundColor: 'rgba(239, 243, 242, 0.5)',
          opacity: scratchOpacity,
        }}
      />

      {/* Rotating Karelia Mandala */}
      <BotanicalMandala size={590} opacity={0.26} />

      {/* SMPTE-Style Rotating Radar Sweep */}
      <div
        style={{
          position: 'absolute',
          width: 390,
          height: 390,
          borderRadius: '50%',
          background: `conic-gradient(from ${sweepAngle}deg, rgba(142, 161, 132, 0.24) 0deg, transparent 70deg)`,
          border: '1px solid rgba(142, 161, 132, 0.25)',
        }}
      />

      {/* Crosshair Reticle Lines */}
      <div
        style={{
          position: 'absolute',
          width: 460,
          height: 1,
          backgroundColor: 'rgba(178, 195, 196, 0.2)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 1,
          height: 460,
          backgroundColor: 'rgba(178, 195, 196, 0.2)',
        }}
      />

      {/* Inner Countdown Ring */}
      <div
        style={{
          position: 'absolute',
          width: 320,
          height: 320,
          borderRadius: '50%',
          border: '1.5px solid rgba(168, 188, 158, 0.45)',
          boxShadow: '0 0 60px rgba(142, 161, 132, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 13,
            letterSpacing: '0.28em',
            color: PALETTE.sageBright,
          }}
        >
          PORTFOLIO OPENING REEL
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 102,
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: '-0.04em',
            color: PALETTE.inkPrimary,
            textShadow: '0 0 28px rgba(168, 188, 158, 0.35)',
          }}
        >
          {countdownNum}
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 12,
            letterSpacing: '0.24em',
            color: PALETTE.amberWarm,
          }}
        >
          KARELIA BOREAL // MMXXVI
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Rotating Karelia Botanical Mandala Ornament
 */
export const BotanicalMandala: React.FC<{
  size?: number;
  opacity?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ size = 460, opacity = 0.16, color = PALETTE.sage, style }) => {
  const frame = useCurrentFrame();
  const rot = frame * 0.16;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      stroke={color}
      strokeWidth={0.9}
      style={{
        opacity,
        transform: `rotate(${rot}deg)`,
        pointerEvents: 'none',
        ...style,
      }}
    >
      <circle cx="100" cy="100" r="32" />
      <circle cx="100" cy="100" r="64" strokeDasharray="4 4" />
      <circle cx="100" cy="100" r="92" />
      <path d="M100 8v184M8 100h184M35 35l130 130M165 35L35 165" />
    </svg>
  );
};

/**
 * Director's Cinema Viewfinder HUD (Timecode + Chapter Marker inside letterbox bars)
 */
export const CinemaHUD: React.FC<{
  chapterLabel: string;
  reelLabel?: string;
}> = ({ chapterLabel, reelLabel = 'REEL 01 // 35MM ANAMORPHIC' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalSeconds = Math.floor(frame / fps);
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  const remFrames = String(frame % fps).padStart(2, '0');
  const blink = Math.floor(frame / 15) % 2 === 0;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        zIndex: 85,
        padding: '32px 56px',
        justifyContent: 'space-between',
        fontFamily: FONTS.mono,
      }}
    >
      {/* Top Bar Inside Letterbox */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 13,
          letterSpacing: '0.18em',
          color: 'rgba(239, 243, 242, 0.74)',
          textTransform: 'uppercase',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: PALETTE.amberWarm,
              opacity: blink ? 1 : 0.28,
              boxShadow: `0 0 10px ${PALETTE.amberWarm}`,
            }}
          />
          <span>{reelLabel}</span>
        </div>
        <div style={{ color: PALETTE.sageBright }}>{chapterLabel}</div>
        <div>{`TC 00:${mins}:${secs}:${remFrames}`}</div>
      </div>

      {/* Bottom Bar Inside Letterbox */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 12,
          letterSpacing: '0.18em',
          color: 'rgba(180, 192, 194, 0.6)',
          textTransform: 'uppercase',
        }}
      >
        <span>KARELIA BOREAL LUT // 2.39:1</span>
        <span>NUR ABDULLAH KHOLIQ · PORTFOLIO FILM</span>
        <span>48KHZ STEREO SFX</span>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Smooth Spring Reveal Text Wrapper
 */
export const KineticLine: React.FC<{
  delay?: number;
  children: React.ReactNode;
  yOffset?: number;
  style?: React.CSSProperties;
}> = ({ delay = 0, children, yOffset = 32, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const prog = spring({
    frame: frame - delay,
    fps,
    config: { damping: 20, stiffness: 112, mass: 0.85 },
  });

  const translateY = interpolate(prog, [0, 1], [yOffset, 0]);
  const opacity = interpolate(prog, [0, 0.55, 1], [0, 0.88, 1]);

  return (
    <div
      style={{
        transform: `translateY(${translateY}px)`,
        opacity,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
