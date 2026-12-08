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
  KineticLine,
  LightLeakFlash,
} from '../components/FilmEffects';
import { FONTS, PALETTE } from '../theme';

const WEB_APPS = [
  {
    kicker: 'WEB APP · CLINICAL PHARMACY',
    title: 'Ruang Obat (Kalarma Obat)',
    desc: '6-point official medication label checker, 3D packaging studio, personal medicine cabinet & DAGUSIBU quizzes.',
    badge: 'BPOM · KEMENKES',
    domain: 'ruang-obat.kalarma.app',
    artwork: 'media/flashcard_pharmacy_care_1796740113022.jpg',
    screenshot: 'media/image_cd0732f4.png',
  },
  {
    kicker: 'WEB APP · HYPERTENSION CARE',
    title: 'TENSI CARE',
    desc: '6 structured hypertension modules, guides to 6+ antihypertensive drug classes & blood pressure tracker.',
    badge: 'PERHI · WHO · BPOM',
    domain: 'tensi-care.health.app',
    artwork: 'media/flashcard_web_apps_1796740114128.jpg',
    screenshot: 'media/image_9f7908d6.png',
  },
  {
    kicker: 'WEB GAME · COZY FANTASY RPG',
    title: 'Kalarma Village',
    desc: 'Cozy fantasy apothecary village adventure with character selection, XP progression & interactive ambient audio.',
    badge: 'INTERACTIVE WEB RPG',
    domain: 'kalarma-village.rpg.app',
    artwork: 'media/flashcard_creative_studio_1796740115574.jpg',
    screenshot: 'media/image_ca912800.png',
  },
];

const CREATIVE_PROOFS = [
  {
    label: 'APOTEK LAKUFARMA · IG',
    metric: '99+ Educational Posts',
    sub: 'Health literacy & pharmacy visual campaigns',
    img: 'media/laku-instagram-proof.png',
    backdrop: 'media/flashcard_creative_studio_1796740115574.jpg',
    isPortraitMobile: true,
  },
  {
    label: 'APOTEK LAKUFARMA · TIKTOK',
    metric: '74.9K+ Peak Video Views',
    sub: 'Short-form pharmacy storytelling & TikTok Shop',
    img: 'media/laku-tiktok-proof.png',
    backdrop: 'media/flashcard_pharmacy_care_1796740113022.jpg',
    isPortraitMobile: true,
  },
  {
    label: 'SASTRA MEDIS · @NURABDULLAHKHOLIQ_',
    metric: '6.4K+ Reach · Shutterstock',
    sub: 'Medical literature, nature photography & @breatodox_',
    img: 'media/personal-instagram-creative-proof.jpg',
    backdrop: 'media/flashcard_archive_journal_1796740116092.jpg',
    isPortraitMobile: true,
  },
  {
    label: 'CREATIVE & BROADCAST ARCHIVE',
    metric: 'Winfield BSD Live Host · 3 Marketplaces',
    sub: 'Canva, CapCut & live property streaming',
    img: 'media/flashcard_archive_journal_1796740116092.jpg',
    backdrop: 'media/flashcard_creative_studio_1796740115574.jpg',
    isPortraitMobile: false,
  },
];

export const PortfolioFilmShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const chapterLabel =
    frame < 165
      ? 'ACT I // PROLOGUE'
      : frame < 345
      ? 'ACT II // CLINICAL PHARMACY'
      : frame < 585
      ? 'ACT III // HEALTH WEB APPS'
      : frame < 780
      ? 'ACT IV // CREATIVE & LIVE HOST'
      : 'ACT V // CREDITS & CONTACT';

  const masterFade = interpolate(
    frame,
    [durationInFrames - 28, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // =========================================================================
  // ACT I (0 - 168f): PROLOGUE & HERO TITLE
  // =========================================================================
  const act1Opacity = interpolate(frame, [0, 18, 152, 168], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const act1Zoom = interpolate(frame, [0, 168], [1.15, 1.03], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const act1Blur = interpolate(frame, [0, 32], [14, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const act1RuleWidth = interpolate(frame, [24, 68], [0, 200], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // =========================================================================
  // ACT II (165 - 348f): THE PHARMACIST (SPLIT SCREEN EDITORIAL)
  // =========================================================================
  const act2Opacity = interpolate(frame, [165, 180, 334, 348], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const act2Spring = spring({
    frame: frame - 168,
    fps,
    config: { damping: 20, stiffness: 100 },
  });
  const act2PortraitDrift = interpolate(frame, [165, 348], [1.08, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // =========================================================================
  // ACT III (345 - 588f): HEALTH WEB APPS (80 frames each)
  // =========================================================================
  const act3Opacity = interpolate(frame, [345, 358, 574, 588], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const appIdx = Math.min(2, Math.max(0, Math.floor((frame - 345) / 80)));
  const appLocal = Math.max(0, (frame - 345) % 80);
  const activeApp = WEB_APPS[appIdx];
  const appLocalOpacity = interpolate(
    appLocal,
    [0, 8, 72, 80],
    [0.12, 1, 1, 0.12],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const appCardSpring = spring({
    frame: appLocal,
    fps,
    config: { damping: 18, stiffness: 112 },
  });

  // =========================================================================
  // ACT IV (585 - 782f): CREATIVE STUDIO & LIVE BROADCAST MONTAGE
  // =========================================================================
  const act4Opacity = interpolate(frame, [585, 598, 767, 782], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const proofIdx = Math.min(3, Math.max(0, Math.floor((frame - 585) / 48)));
  const proofLocal = Math.max(0, (frame - 585) % 48);
  const activeProof = CREATIVE_PROOFS[proofIdx];
  const proofLocalOpacity = interpolate(
    proofLocal,
    [0, 6, 42, 48],
    [0.2, 1, 1, 0.2],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const proofScale = interpolate(proofLocal, [0, 48], [1.05, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // =========================================================================
  // ACT V (780 - 960f): END CREDITS & CONTACT SLATE
  // =========================================================================
  const act5Opacity = interpolate(frame, [780, 804], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const act5Spring = spring({
    frame: frame - 785,
    fps,
    config: { damping: 20, stiffness: 90 },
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
      {/* AUDIO LAYER: Full Movie Score + Riser + Frame-Accurate SFX */}
      <Audio src={staticFile('sfx/cinema-score-film.mp3')} volume={0.58} />
      <Sequence from={0} durationInFrames={68}>
        <Audio src={staticFile('sfx/sfx-film-reel.mp3')} volume={0.48} />
      </Sequence>
      <Sequence from={6} durationInFrames={42}>
        <Audio src={staticFile('sfx/sfx-riser-swell.mp3')} volume={0.45} />
      </Sequence>
      <Sequence from={26} durationInFrames={80}>
        <Audio src={staticFile('sfx/sfx-boom-drop.mp3')} volume={0.78} />
      </Sequence>

      {/* Act II cut whoosh */}
      <Sequence from={162} durationInFrames={36}>
        <Audio src={staticFile('sfx/sfx-whoosh-cinematic.mp3')} volume={0.55} />
      </Sequence>

      {/* Act III cut whoosh + 3 Web App chimes */}
      <Sequence from={342} durationInFrames={36}>
        <Audio src={staticFile('sfx/sfx-whoosh-cinematic.mp3')} volume={0.58} />
      </Sequence>
      <Sequence from={350} durationInFrames={30}>
        <Audio src={staticFile('sfx/sfx-ui-chime.mp3')} volume={0.5} />
      </Sequence>
      <Sequence from={426} durationInFrames={30}>
        <Audio src={staticFile('sfx/sfx-ui-chime.mp3')} volume={0.5} />
      </Sequence>
      <Sequence from={506} durationInFrames={30}>
        <Audio src={staticFile('sfx/sfx-ui-chime.mp3')} volume={0.5} />
      </Sequence>

      {/* Act IV cut whoosh + camera shutter snaps */}
      <Sequence from={582} durationInFrames={36}>
        <Audio src={staticFile('sfx/sfx-whoosh-cinematic.mp3')} volume={0.55} />
      </Sequence>
      <Sequence from={590} durationInFrames={20}>
        <Audio src={staticFile('sfx/sfx-camera-shutter.mp3')} volume={0.58} />
      </Sequence>
      <Sequence from={634} durationInFrames={20}>
        <Audio src={staticFile('sfx/sfx-camera-shutter.mp3')} volume={0.55} />
      </Sequence>
      <Sequence from={682} durationInFrames={20}>
        <Audio src={staticFile('sfx/sfx-camera-shutter.mp3')} volume={0.55} />
      </Sequence>
      <Sequence from={730} durationInFrames={20}>
        <Audio src={staticFile('sfx/sfx-camera-shutter.mp3')} volume={0.55} />
      </Sequence>

      {/* Act V final resolve */}
      <Sequence from={778} durationInFrames={110}>
        <Audio src={staticFile('sfx/sfx-final-resolve.mp3')} volume={0.74} />
      </Sequence>

      {/* =================================================================== */}
      {/* ACT I (0 - 168f): PROLOGUE & HERO TITLE                             */}
      {/* =================================================================== */}
      {frame < 170 && (
        <AbsoluteFill style={{ opacity: act1Opacity }}>
          <AbsoluteFill
            style={{
              transform: `scale(${act1Zoom})`,
              filter: `blur(${act1Blur}px) contrast(1.16) saturate(1.06) sepia(0.08) brightness(0.76)`,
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
                'linear-gradient(96deg, rgba(9, 14, 15, 0.95) 0%, rgba(12, 18, 19, 0.78) 46%, rgba(12, 18, 19, 0.24) 100%)',
            }}
          />
          <BotanicalMandala
            size={480}
            opacity={0.16}
            style={{ position: 'absolute', left: -110, top: 80 }}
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
            <KineticLine delay={16}>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  letterSpacing: '0.26em',
                  color: PALETTE.sageBright,
                }}
              >
                A PORTFOLIO FILM · TANGERANG, INDONESIA
              </div>
            </KineticLine>
            <KineticLine delay={26}>
              <h1
                style={{
                  margin: 0,
                  fontSize: 96,
                  fontWeight: 800,
                  lineHeight: 0.95,
                  letterSpacing: '-0.035em',
                  textShadow: '0 16px 40px rgba(0, 0, 0, 0.65)',
                }}
              >
                NUR ABDULLAH
                <br />
                <span style={{ color: PALETTE.sage }}>KHOLIQ</span>
              </h1>
            </KineticLine>
            <div
              style={{
                width: act1RuleWidth,
                height: 2,
                background: `linear-gradient(90deg, ${PALETTE.amberWarm}, ${PALETTE.sage})`,
                borderRadius: 2,
              }}
            />
            <KineticLine delay={38}>
              <p
                style={{
                  margin: 0,
                  fontSize: 27,
                  color: PALETTE.inkSecondary,
                  maxWidth: 740,
                  lineHeight: 1.45,
                }}
              >
                Clinical rigor meets visual storytelling — bridging pharmacy
                practice, interactive health web apps, and creative broadcast.
              </p>
            </KineticLine>
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT II (165 - 348f): THE PHARMACIST                                 */}
      {/* =================================================================== */}
      {frame >= 165 && frame < 350 && (
        <AbsoluteFill
          style={{
            opacity: act2Opacity,
            background:
              'linear-gradient(135deg, #0D1415 0%, #152122 55%, #0B1011 100%)',
            padding: '132px 104px',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 64,
          }}
        >
          {/* Left Editorial Column */}
          <div
            style={{
              flex: 1.15,
              display: 'flex',
              flexDirection: 'column',
              gap: 22,
            }}
          >
            <KineticLine delay={172}>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  letterSpacing: '0.24em',
                  color: PALETTE.amberWarm,
                }}
              >
                01 // CLINICAL PHARMACY &amp; LEADERSHIP
              </div>
            </KineticLine>
            <KineticLine delay={180}>
              <h2
                style={{
                  margin: 0,
                  fontSize: 64,
                  fontWeight: 800,
                  lineHeight: 1.03,
                  letterSpacing: '-0.03em',
                }}
              >
                Farmasis Klinis.
                <br />
                <span style={{ color: PALETTE.sage }}>Ketelitian &amp; PIO.</span>
              </h2>
            </KineticLine>
            <KineticLine delay={190}>
              <p
                style={{
                  margin: 0,
                  fontSize: 22,
                  color: PALETTE.inkSecondary,
                  lineHeight: 1.55,
                  maxWidth: 680,
                }}
              >
                Final-year S1 Clinical &amp; Community Pharmacy student at
                STIKes Widya Dharma Husada (Class President) with real-world
                dispensing, compounding, and patient counseling experience.
              </p>
            </KineticLine>
            <KineticLine delay={200}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 16,
                  marginTop: 8,
                }}
              >
                {[
                  ['STIKes WDH', 'S1 Farmasi Klinis (2023—2027)'],
                  ['Apotek LakuFarma', 'ATTK · Resep, Racikan & PIO'],
                  ['Apotek Granada', 'Pharmacy Assistant Internship'],
                  ['SMK Letris 2', 'Vocational Pharmacy Foundation'],
                ].map(([t, s]) => (
                  <div
                    key={t}
                    style={{
                      padding: '16px 20px',
                      borderRadius: 14,
                      backgroundColor: 'rgba(32, 41, 43, 0.78)',
                      border: `1px solid ${PALETTE.lineSubtle}`,
                      boxShadow: '0 10px 24px rgba(0, 0, 0, 0.28)',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 18,
                        fontWeight: 700,
                        color: PALETTE.inkPrimary,
                      }}
                    >
                      {t}
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        color: PALETTE.sageBright,
                        marginTop: 4,
                      }}
                    >
                      {s}
                    </div>
                  </div>
                ))}
              </div>
            </KineticLine>
          </div>

          {/* Right Cinema Portrait Card */}
          <div
            style={{
              flex: 0.85,
              height: 660,
              borderRadius: 24,
              overflow: 'hidden',
              border: `1.5px solid ${PALETTE.lineAccent}`,
              boxShadow: '0 32px 72px rgba(0, 0, 0, 0.68)',
              position: 'relative',
              transform: `translateY(${interpolate(
                act2Spring,
                [0, 1],
                [48, 0]
              )}px)`,
            }}
          >
            <Img
              src={staticFile('media/about_pharmacist_portrait_1796740114657.jpg')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 18%',
                transform: `scale(${act2PortraitDrift})`,
                filter: 'contrast(1.12) saturate(1.06) sepia(0.06)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to top, rgba(10, 15, 16, 0.92) 0%, transparent 45%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 28,
                right: 28,
                bottom: 24,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
              }}
            >
              <div>
                <div style={{ fontSize: 22, fontWeight: 700 }}>
                  Nur Abdullah Kholiq
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 13,
                    color: PALETTE.sageBright,
                    marginTop: 4,
                  }}
                >
                  CLASS PRESIDENT · STIKES WDH
                </div>
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 13,
                  padding: '6px 14px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(142, 161, 132, 0.2)',
                  border: `1px solid ${PALETTE.lineAccent}`,
                  color: PALETTE.inkPrimary,
                }}
              >
                DAGUSIBU &amp; PIO
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT III (345 - 588f): INTERACTIVE HEALTH WEB APPS                   */}
      {/* =================================================================== */}
      {frame >= 345 && frame < 590 && (
        <AbsoluteFill style={{ opacity: act3Opacity * appLocalOpacity }}>
          {/* Atmospheric blurred artwork backdrop */}
          <AbsoluteFill
            style={{
              filter: 'blur(20px) brightness(0.32) saturate(1.15)',
              transform: 'scale(1.12)',
            }}
          >
            <Img
              src={staticFile(activeApp.artwork)}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </AbsoluteFill>
          <AbsoluteFill
            style={{
              background:
                'radial-gradient(circle at 65% 50%, rgba(16, 36, 34, 0.42) 0%, rgba(8, 12, 13, 0.88) 100%)',
            }}
          />

          <AbsoluteFill
            style={{
              padding: '132px 104px',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 54,
            }}
          >
            {/* Left Copy */}
            <div
              style={{
                flex: 0.88,
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
                transform: `translateY(${interpolate(
                  appCardSpring,
                  [0, 1],
                  [26, 0]
                )}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  letterSpacing: '0.22em',
                  color: PALETTE.sageBright,
                }}
              >
                {`0${appIdx + 1} / 03 // ${activeApp.kicker}`}
              </div>
              <h2
                style={{
                  margin: 0,
                  fontSize: 58,
                  fontWeight: 800,
                  lineHeight: 1.05,
                  letterSpacing: '-0.03em',
                }}
              >
                {activeApp.title}
              </h2>
              <p
                style={{
                  margin: 0,
                  fontSize: 22,
                  lineHeight: 1.52,
                  color: PALETTE.inkSecondary,
                }}
              >
                {activeApp.desc}
              </p>
              <div
                style={{
                  marginTop: 6,
                  alignSelf: 'flex-start',
                  padding: '10px 22px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(142, 161, 132, 0.2)',
                  border: `1px solid ${PALETTE.lineAccent}`,
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  letterSpacing: '0.14em',
                  color: PALETTE.sageBright,
                }}
              >
                {activeApp.badge}
              </div>

              {/* 3-App Stepper Indicator */}
              <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
                {WEB_APPS.map((item, idx) => (
                  <div
                    key={item.title}
                    style={{
                      width: idx === appIdx ? 54 : 20,
                      height: 4,
                      borderRadius: 999,
                      backgroundColor:
                        idx === appIdx
                          ? PALETTE.amberWarm
                          : 'rgba(180, 192, 194, 0.26)',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Right Browser Window Mockup Frame with Real App Screenshot */}
            <div
              style={{
                flex: 1.18,
                height: 610,
                borderRadius: 20,
                overflow: 'hidden',
                border: `1.5px solid ${PALETTE.lineAccent}`,
                boxShadow: '0 36px 90px rgba(0, 0, 0, 0.76)',
                backgroundColor: '#0B1011',
                display: 'flex',
                flexDirection: 'column',
                transform: `perspective(1200px) rotateY(-3.5deg) scale(${interpolate(
                  appLocal,
                  [0, 80],
                  [0.98, 1.02]
                )})`,
              }}
            >
              {/* Sleek Browser Chrome Top Bar */}
              <div
                style={{
                  height: 42,
                  backgroundColor: '#131B1C',
                  borderBottom: `1px solid ${PALETTE.lineSubtle}`,
                  padding: '0 18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', gap: 8 }}>
                  <span
                    style={{
                      width: 11,
                      height: 11,
                      borderRadius: '50%',
                      backgroundColor: '#D9866A',
                    }}
                  />
                  <span
                    style={{
                      width: 11,
                      height: 11,
                      borderRadius: '50%',
                      backgroundColor: '#D9A76A',
                    }}
                  />
                  <span
                    style={{
                      width: 11,
                      height: 11,
                      borderRadius: '50%',
                      backgroundColor: '#8EA184',
                    }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 12,
                    letterSpacing: '0.08em',
                    color: PALETTE.inkSecondary,
                    backgroundColor: 'rgba(12, 17, 18, 0.72)',
                    padding: '4px 16px',
                    borderRadius: 999,
                    border: `1px solid ${PALETTE.lineSubtle}`,
                  }}
                >
                  {activeApp.domain}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 11,
                    color: PALETTE.amberWarm,
                    letterSpacing: '0.12em',
                  }}
                >
                  LIVE UI
                </div>
              </div>

              {/* Screenshot Viewport */}
              <div
                style={{
                  flex: 1,
                  position: 'relative',
                  overflow: 'hidden',
                  backgroundColor: '#0A0E0F',
                }}
              >
                <Img
                  src={staticFile(activeApp.screenshot)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    filter: 'contrast(1.06) saturate(1.05)',
                  }}
                />
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT IV (585 - 782f): CREATIVE STUDIO, SOCIAL PROOFS & LIVE HOST     */}
      {/* =================================================================== */}
      {frame >= 585 && frame < 784 && (
        <AbsoluteFill
          style={{
            opacity: act4Opacity * proofLocalOpacity,
            background:
              'linear-gradient(125deg, #0D1314 0%, #192425 50%, #0A0E0F 100%)',
            padding: '130px 104px',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 56,
          }}
        >
          {/* Left Rapid Proof Frame — Smartphone Mockup for Tall Mobile Screenshots, Cinema Frame for Landscape */}
          <div
            style={{
              flex: 1.05,
              height: 640,
              borderRadius: 24,
              overflow: 'hidden',
              border: `1.5px solid ${PALETTE.lineAccent}`,
              boxShadow: '0 32px 80px rgba(0, 0, 0, 0.7)',
              position: 'relative',
              backgroundColor: '#0A0E0F',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Blurred moody backdrop */}
            <Img
              src={staticFile(activeProof.backdrop)}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'blur(20px) brightness(0.32) saturate(1.1)',
                transform: 'scale(1.12)',
              }}
            />

            {activeProof.isPortraitMobile ? (
              <div
                style={{
                  position: 'relative',
                  height: 560,
                  aspectRatio: '9 / 19',
                  borderRadius: 28,
                  padding: 8,
                  backgroundColor: '#12191A',
                  border: `1.5px solid rgba(168, 188, 158, 0.5)`,
                  boxShadow: '0 28px 64px rgba(0, 0, 0, 0.85)',
                  transform: `scale(${proofScale})`,
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 21,
                    overflow: 'hidden',
                    backgroundColor: '#050809',
                  }}
                >
                  <Img
                    src={staticFile(activeProof.img)}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                    }}
                  />
                </div>
              </div>
            ) : (
              <Img
                src={staticFile(activeProof.img)}
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${proofScale})`,
                  filter: 'contrast(1.1) saturate(1.06)',
                }}
              />
            )}

            {/* Bottom Caption Overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to top, rgba(9, 13, 14, 0.94) 0%, rgba(9, 13, 14, 0.35) 26%, transparent 50%)',
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 28,
                right: 28,
                bottom: 22,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 12,
                    letterSpacing: '0.18em',
                    color: PALETTE.amberWarm,
                  }}
                >
                  {activeProof.label}
                </div>
                <div style={{ fontSize: 25, fontWeight: 700, marginTop: 4 }}>
                  {activeProof.metric}
                </div>
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  color: PALETTE.sageBright,
                  padding: '6px 12px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(17, 23, 24, 0.8)',
                  border: `1px solid ${PALETTE.lineSubtle}`,
                }}
              >
                {`0${proofIdx + 1} / 04`}
              </div>
            </div>
          </div>

          {/* Right Narrative Block */}
          <div
            style={{
              flex: 0.95,
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            <KineticLine delay={590}>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  letterSpacing: '0.24em',
                  color: PALETTE.sageBright,
                }}
              >
                04 // CREATIVE STUDIO &amp; LIVE BROADCAST
              </div>
            </KineticLine>
            <KineticLine delay={598}>
              <h2
                style={{
                  margin: 0,
                  fontSize: 58,
                  fontWeight: 800,
                  lineHeight: 1.05,
                  letterSpacing: '-0.03em',
                }}
              >
                Canva, CapCut &amp;
                <br />
                <span style={{ color: PALETTE.amberWarm }}>
                  Live Property Host.
                </span>
              </h2>
            </KineticLine>
            <KineticLine delay={608}>
              <p
                style={{
                  margin: 0,
                  fontSize: 22,
                  lineHeight: 1.55,
                  color: PALETTE.inkSecondary,
                }}
              >
                9 months scaling Apotek LakuFarma digital channels &amp; 3
                marketplaces (TikTok Shop, Shopee, Tokopedia), hosting live
                property broadcasts for Winfield BSD, and curating medical
                literature at @breatodox_.
              </p>
            </KineticLine>

            <KineticLine delay={616}>
              <div
                style={{
                  padding: '14px 20px',
                  borderRadius: 14,
                  backgroundColor: 'rgba(32, 41, 43, 0.72)',
                  border: `1px solid ${PALETTE.lineSubtle}`,
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  color: PALETTE.mist,
                }}
              >
                {`ACTIVE PROOF: ${activeProof.sub}`}
              </div>
            </KineticLine>
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT V (780 - 960f): END CREDITS & CONTACT SLATE                     */}
      {/* =================================================================== */}
      {frame >= 780 && (
        <AbsoluteFill
          style={{
            opacity: act5Opacity,
            alignItems: 'center',
            justifyContent: 'center',
            background:
              'radial-gradient(circle at 50% 42%, #182324 0%, #090D0E 82%)',
          }}
        >
          <BotanicalMandala size={640} opacity={0.18} />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 22,
              transform: `scale(${interpolate(act5Spring, [0, 1], [0.94, 1])})`,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: 118,
                height: 118,
                borderRadius: '50%',
                padding: 4,
                background: `linear-gradient(135deg, ${PALETTE.sage}, ${PALETTE.amberWarm})`,
                boxShadow: '0 24px 56px rgba(0, 0, 0, 0.62)',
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
                fontSize: 15,
                letterSpacing: '0.28em',
                color: PALETTE.sageBright,
              }}
            >
              OPEN FOR PHARMACY, LIVE HOST &amp; WEB COLLABORATION
            </div>

            <div
              style={{
                fontSize: 64,
                fontWeight: 800,
                letterSpacing: '-0.03em',
                color: PALETTE.inkPrimary,
              }}
            >
              NUR ABDULLAH KHOLIQ
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: 14,
                fontFamily: FONTS.mono,
                fontSize: 15,
                color: PALETTE.inkSecondary,
              }}
            >
              {[
                'snowypalter@gmail.com',
                'WA 087824890792',
                '@nurabdullahkholiq_',
                'Tangerang, Indonesia',
              ].map((contact) => (
                <span
                  key={contact}
                  style={{
                    padding: '8px 18px',
                    borderRadius: 999,
                    backgroundColor: 'rgba(24, 32, 34, 0.8)',
                    border: `1px solid ${PALETTE.lineAccent}`,
                  }}
                >
                  {contact}
                </span>
              ))}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ATMOSPHERIC BOKEH, CHROMATIC PULSES, CAMERA FLASHES & LENS FLARES */}
      <AtmosphericBokeh intensity={0.95} />
      <AnamorphicFlare triggerFrame={24} duration={36} yPercent={42} />

      <LightLeakFlash triggerFrame={162} duration={20} />
      <ChromaticCutPulse triggerFrame={165} duration={12} />
      <AnamorphicFlare triggerFrame={166} duration={30} yPercent={50} />

      <LightLeakFlash triggerFrame={342} duration={20} />
      <ChromaticCutPulse triggerFrame={345} duration={12} />
      <AnamorphicFlare triggerFrame={348} duration={32} yPercent={44} />
      <ChromaticCutPulse triggerFrame={425} duration={10} />
      <AnamorphicFlare triggerFrame={426} duration={24} yPercent={56} />
      <ChromaticCutPulse triggerFrame={505} duration={10} />
      <AnamorphicFlare triggerFrame={506} duration={24} yPercent={48} />

      <LightLeakFlash triggerFrame={582} duration={20} />
      <ChromaticCutPulse triggerFrame={585} duration={12} />
      <AnamorphicFlare
        triggerFrame={586}
        duration={30}
        yPercent={52}
        color="rgba(217, 167, 106, 0.68)"
      />
      <CameraShutterFlash triggerFrame={590} duration={10} />
      <CameraShutterFlash triggerFrame={634} duration={10} />
      <CameraShutterFlash triggerFrame={682} duration={10} />
      <CameraShutterFlash triggerFrame={730} duration={10} />

      <LightLeakFlash triggerFrame={776} duration={24} />
      <ChromaticCutPulse triggerFrame={780} duration={14} />
      <AnamorphicFlare
        triggerFrame={782}
        duration={42}
        yPercent={50}
        color="rgba(217, 167, 106, 0.72)"
      />

      {/* FILM COLOR GRADE, 2.39:1 LETTERBOX + DIRECTOR HUD */}
      <FilmGradeOverlay grainOpacity={0.085} warmth={0.19} />
      <AnamorphicLetterbox barHeight={106} fadeInFrames={24} />
      <CinemaHUD chapterLabel={chapterLabel} />
    </AbsoluteFill>
  );
};
