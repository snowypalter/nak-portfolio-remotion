import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  AnamorphicFlare,
  AnamorphicLetterbox,
  AtmosphericBokeh,
  BotanicalMandala,
  CameraShutterFlash,
  ChromaticCutPulse,
  CinemaHUD,
  FilmGradeOverlay,
  FilmLeaderCountdown,
  KineticLine,
  LightLeakFlash,
} from '../components/FilmEffects';
import { FONTS, PALETTE } from '../theme';

const OPENING_PILLARS = [
  {
    num: '01',
    tag: 'CLINICAL PHARMACY',
    title: 'Precision & Patient Care',
    meta: 'STIKes WDH · Apotek LakuFarma · PIO',
    img: 'media/flashcard_pharmacy_care_1796740113022.jpg',
  },
  {
    num: '02',
    tag: 'HEALTH WEB APPS',
    title: 'Interactive Digital Tools',
    meta: 'Ruang Obat · TENSI CARE · Kalarma Village',
    img: 'media/flashcard_web_apps_1796740114128.jpg',
  },
  {
    num: '03',
    tag: 'CREATIVE & LIVE HOST',
    title: 'Visual Storytelling',
    meta: 'Winfield BSD · Canva & CapCut · @breatodox_',
    img: 'media/flashcard_creative_studio_1796740115574.jpg',
  },
];

export const PortfolioOpening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const chapterLabel =
    frame < 55
      ? 'OPENING // FILM LEADER'
      : frame < 185
      ? 'ACT I // IDENTITY REVEAL'
      : frame < 335
      ? 'ACT II // THREE CORE PILLARS'
      : 'OPENING SLATE // MMXXVI';

  const masterFade = interpolate(
    frame,
    [durationInFrames - 22, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Beat 2 (54 - 188): Hero Title & Portrait
  const heroZoom = interpolate(frame, [54, 188], [1.15, 1.03], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const heroBlur = interpolate(frame, [54, 82], [14, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const heroOpacity = interpolate(frame, [54, 68, 174, 188], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const heroRuleWidth = interpolate(frame, [62, 100], [0, 180], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Beat 3 (185 - 335): Three Pillars Rapid Cut (50 frames each)
  const pillarIdx = Math.min(2, Math.max(0, Math.floor((frame - 185) / 50)));
  const pillarLocalFrame = Math.max(0, (frame - 185) % 50);
  const activePillar = OPENING_PILLARS[pillarIdx];
  const pillarMasterOpacity = interpolate(
    frame,
    [185, 195, 325, 336],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const pillarLocalOpacity = interpolate(
    pillarLocalFrame,
    [0, 7, 43, 50],
    [0.15, 1, 1, 0.15],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const pillarScale = interpolate(pillarLocalFrame, [0, 50], [1.1, 1.02], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pillarSlideSpring = spring({
    frame: pillarLocalFrame,
    fps,
    config: { damping: 18, stiffness: 135, mass: 0.75 },
  });
  const pillarTextY = interpolate(pillarSlideSpring, [0, 1], [26, 0]);

  // Beat 4 (335 - 450): Final Opening Emblem Card
  const endCardSpring = spring({
    frame: frame - 336,
    fps,
    config: { damping: 18, stiffness: 95 },
  });
  const endOpacity = interpolate(frame, [335, 354], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shimmerPos = interpolate(frame, [348, 435], [-120, 120], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bgBase,
        fontFamily: FONTS.sans,
        color: PALETTE.inkPrimary,
        opacity: masterFade,
        overflow: 'hidden',
      }}
    >
      {/* AUDIO LAYER: Score + Riser + Frame-Synced Sound Effects */}
      <Audio src={staticFile('sfx/cinema-drone-opening.mp3')} volume={0.62} />
      <Sequence from={0} durationInFrames={68}>
        <Audio src={staticFile('sfx/sfx-film-reel.mp3')} volume={0.55} />
      </Sequence>
      <Sequence from={30} durationInFrames={42}>
        <Audio src={staticFile('sfx/sfx-riser-swell.mp3')} volume={0.52} />
      </Sequence>
      <Sequence from={54} durationInFrames={80}>
        <Audio src={staticFile('sfx/sfx-boom-drop.mp3')} volume={0.78} />
      </Sequence>
      <Sequence from={54} durationInFrames={36}>
        <Audio src={staticFile('sfx/sfx-whoosh-cinematic.mp3')} volume={0.52} />
      </Sequence>
      <Sequence from={184} durationInFrames={36}>
        <Audio src={staticFile('sfx/sfx-whoosh-cinematic.mp3')} volume={0.52} />
      </Sequence>
      <Sequence from={189} durationInFrames={30}>
        <Audio src={staticFile('sfx/sfx-ui-chime.mp3')} volume={0.48} />
      </Sequence>
      <Sequence from={234} durationInFrames={34}>
        <Audio src={staticFile('sfx/sfx-whoosh-cinematic.mp3')} volume={0.4} />
      </Sequence>
      <Sequence from={237} durationInFrames={30}>
        <Audio src={staticFile('sfx/sfx-ui-chime.mp3')} volume={0.48} />
      </Sequence>
      <Sequence from={284} durationInFrames={34}>
        <Audio src={staticFile('sfx/sfx-whoosh-cinematic.mp3')} volume={0.4} />
      </Sequence>
      <Sequence from={287} durationInFrames={30}>
        <Audio src={staticFile('sfx/sfx-ui-chime.mp3')} volume={0.48} />
      </Sequence>
      <Sequence from={334} durationInFrames={100}>
        <Audio src={staticFile('sfx/sfx-final-resolve.mp3')} volume={0.74} />
      </Sequence>

      {/* BEAT 1: 35MM FILM LEADER COUNTDOWN (0 - 58f) */}
      <FilmLeaderCountdown endFrame={58} />

      {/* BEAT 2: HERO PORTRAIT & IDENTITY REVEAL (54 - 188f) */}
      {frame >= 54 && frame < 190 && (
        <AbsoluteFill style={{ opacity: heroOpacity }}>
          <AbsoluteFill
            style={{
              transform: `scale(${heroZoom})`,
              filter: `blur(${heroBlur}px) contrast(1.16) saturate(1.06) sepia(0.08) brightness(0.76)`,
            }}
          >
            <Img
              src={staticFile('media/hero_director_portrait_1796740114255.jpg')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '62% 24%',
              }}
            />
          </AbsoluteFill>

          <AbsoluteFill
            style={{
              background:
                'linear-gradient(95deg, rgba(9, 14, 15, 0.95) 0%, rgba(12, 18, 19, 0.76) 46%, rgba(12, 18, 19, 0.22) 100%)',
            }}
          />

          <BotanicalMandala
            size={480}
            opacity={0.14}
            style={{ position: 'absolute', left: -120, top: 80 }}
          />

          <div
            style={{
              position: 'absolute',
              left: 112,
              top: 120,
              bottom: 120,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              maxWidth: 960,
              gap: 20,
            }}
          >
            <KineticLine delay={60}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 14,
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  letterSpacing: '0.24em',
                  color: PALETTE.sageBright,
                  textTransform: 'uppercase',
                }}
              >
                <span
                  style={{
                    width: 40,
                    height: 1.5,
                    backgroundColor: PALETTE.sage,
                  }}
                />
                CLINICAL RIGOR MEETS VISUAL STORYTELLING
              </div>
            </KineticLine>

            <KineticLine delay={68}>
              <h1
                style={{
                  margin: 0,
                  fontSize: 94,
                  fontWeight: 800,
                  lineHeight: 0.95,
                  letterSpacing: '-0.035em',
                  color: PALETTE.inkPrimary,
                  textShadow: '0 16px 40px rgba(0, 0, 0, 0.65)',
                }}
              >
                NUR ABDULLAH
                <br />
                <span style={{ color: PALETTE.sage }}>KHOLIQ</span>
              </h1>
            </KineticLine>

            {/* Animated Gold/Sage Hairline Rule */}
            <div
              style={{
                width: heroRuleWidth,
                height: 2,
                background: `linear-gradient(90deg, ${PALETTE.amberWarm}, ${PALETTE.sage})`,
                borderRadius: 2,
              }}
            />

            <KineticLine delay={78}>
              <p
                style={{
                  margin: 0,
                  fontSize: 27,
                  fontWeight: 500,
                  color: PALETTE.inkSecondary,
                  letterSpacing: '-0.01em',
                }}
              >
                Pharmacy &amp; Creative Builder · STIKes WDH · Tangerang
              </p>
            </KineticLine>

            <KineticLine delay={86}>
              <div style={{ display: 'flex', gap: 12, marginTop: 4 }}>
                {['S1 Clinical Pharmacy', 'Health Web Apps', 'Live Host & Studio'].map(
                  (tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: '8px 18px',
                        borderRadius: 999,
                        border: `1px solid ${PALETTE.lineAccent}`,
                        backgroundColor: 'rgba(17, 23, 24, 0.72)',
                        fontFamily: FONTS.mono,
                        fontSize: 13,
                        letterSpacing: '0.1em',
                        color: PALETTE.mist,
                      }}
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </KineticLine>
          </div>
        </AbsoluteFill>
      )}

      {/* BEAT 3: THREE CORE PILLARS RAPID MONTAGE (185 - 336f) */}
      {frame >= 185 && frame < 338 && (
        <AbsoluteFill style={{ opacity: pillarMasterOpacity * pillarLocalOpacity }}>
          <AbsoluteFill
            style={{
              transform: `scale(${pillarScale})`,
              filter: 'contrast(1.16) saturate(1.06) sepia(0.08) brightness(0.6)',
            }}
          >
            <Img
              src={staticFile(activePillar.img)}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </AbsoluteFill>

          <AbsoluteFill
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(12, 17, 18, 0.42) 0%, rgba(7, 11, 12, 0.9) 100%)',
            }}
          />

          <AbsoluteFill
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              padding: '120px 140px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 18,
                transform: `translateY(${pillarTextY}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  letterSpacing: '0.28em',
                  color: PALETTE.amberWarm,
                }}
              >
                {`${activePillar.num} // ${activePillar.tag}`}
              </div>
              <div
                style={{
                  fontSize: 76,
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.04,
                  color: PALETTE.inkPrimary,
                  textShadow: '0 14px 40px rgba(0, 0, 0, 0.72)',
                }}
              >
                {activePillar.title}
              </div>
              <div
                style={{
                  marginTop: 4,
                  padding: '10px 26px',
                  border: `1px solid ${PALETTE.lineAccent}`,
                  backgroundColor: 'rgba(17, 23, 24, 0.78)',
                  borderRadius: 999,
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  letterSpacing: '0.12em',
                  color: PALETTE.mist,
                }}
              >
                {activePillar.meta}
              </div>

              {/* Clean 3-Segment Timeline Stepper */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginTop: 18,
                }}
              >
                {OPENING_PILLARS.map((p, idx) => (
                  <div
                    key={p.num}
                    style={{
                      width: idx === pillarIdx ? 52 : 20,
                      height: 4,
                      borderRadius: 999,
                      backgroundColor:
                        idx === pillarIdx
                          ? PALETTE.amberWarm
                          : 'rgba(180, 192, 194, 0.28)',
                      boxShadow:
                        idx === pillarIdx
                          ? `0 0 12px rgba(217, 167, 106, 0.6)`
                          : 'none',
                    }}
                  />
                ))}
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* BEAT 4: PROFESSIONAL OPENING END SLATE (335 - 450f) */}
      {frame >= 335 && (
        <AbsoluteFill
          style={{
            opacity: endOpacity,
            alignItems: 'center',
            justifyContent: 'center',
            background:
              'radial-gradient(circle at 50% 45%, #1A2527 0%, #090D0E 80%)',
          }}
        >
          <BotanicalMandala size={620} opacity={0.18} />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 22,
              transform: `scale(${interpolate(endCardSpring, [0, 1], [0.92, 1])})`,
            }}
          >
            <div
              style={{
                position: 'relative',
                width: 120,
                height: 120,
                borderRadius: '50%',
                padding: 4,
                background: `linear-gradient(135deg, ${PALETTE.sage}, ${PALETTE.amberWarm})`,
                boxShadow: '0 22px 54px rgba(0, 0, 0, 0.62)',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  backgroundColor: PALETTE.bgBase,
                }}
              >
                <Img
                  src={staticFile('media/image_dae9a275.png')}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 20%',
                  }}
                />
              </div>
            </div>

            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 14,
                letterSpacing: '0.32em',
                color: PALETTE.sageBright,
                textTransform: 'uppercase',
              }}
            >
              OFFICIAL PORTFOLIO OPENING
            </div>

            <div
              style={{
                position: 'relative',
                fontSize: 64,
                fontWeight: 800,
                letterSpacing: '-0.03em',
                color: PALETTE.inkPrimary,
                textAlign: 'center',
                overflow: 'hidden',
                padding: '0 16px',
              }}
            >
              NUR ABDULLAH KHOLIQ
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: `linear-gradient(105deg, transparent ${
                    shimmerPos - 25
                  }%, rgba(217, 167, 106, 0.25) ${shimmerPos}%, transparent ${
                    shimmerPos + 25
                  }%)`,
                  mixBlendMode: 'screen',
                  pointerEvents: 'none',
                }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: '0.14em',
                color: PALETTE.inkSecondary,
              }}
            >
              <span>CLINICAL PHARMACY</span>
              <span style={{ color: PALETTE.amberWarm }}>•</span>
              <span>HEALTH WEB APPS</span>
              <span style={{ color: PALETTE.amberWarm }}>•</span>
              <span>DIGITAL CREATIVE</span>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ATMOSPHERIC BOKEH, CHROMATIC PULSES, LENS FLARES & LIGHT LEAKS */}
      <AtmosphericBokeh intensity={0.95} />
      <LightLeakFlash triggerFrame={52} duration={22} />
      <ChromaticCutPulse triggerFrame={54} duration={14} />
      <AnamorphicFlare triggerFrame={56} duration={34} yPercent={42} />

      <LightLeakFlash triggerFrame={182} duration={18} />
      <ChromaticCutPulse triggerFrame={185} duration={12} />
      <ChromaticCutPulse triggerFrame={235} duration={10} />
      <AnamorphicFlare triggerFrame={234} duration={24} yPercent={54} />
      <ChromaticCutPulse triggerFrame={285} duration={10} />
      <AnamorphicFlare triggerFrame={284} duration={24} yPercent={46} />

      <LightLeakFlash triggerFrame={332} duration={24} />
      <ChromaticCutPulse triggerFrame={335} duration={14} />
      <AnamorphicFlare
        triggerFrame={338}
        duration={40}
        yPercent={50}
        color="rgba(217, 167, 106, 0.72)"
      />

      {/* MOVIE COLOR GRADE + 2.39:1 LETTERBOX + DIRECTOR HUD */}
      <FilmGradeOverlay grainOpacity={0.08} warmth={0.19} />
      <AnamorphicLetterbox barHeight={106} fadeInFrames={20} />
      <CinemaHUD
        chapterLabel={chapterLabel}
        reelLabel="OPENING REEL // 35MM ANAMORPHIC"
      />
    </AbsoluteFill>
  );
};
