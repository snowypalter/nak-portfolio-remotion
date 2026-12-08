# 🎬 Remotion Professional Video Guide

Panduan lengkap untuk video Remotion portfolio Nur Abdullah Kholiq dengan efek sinematik kelas film dan sound design profesional.

## 📋 Daftar Isi
1. [Quick Start](#quick-start)
2. [Audio & Sound Effects](#audio--sound-effects)
3. [Visual Effects & Cinematography](#visual-effects--cinematography)
4. [Render Commands](#render-commands)
5. [Project Structure](#project-structure)
6. [Performance Tips](#performance-tips)

---

## Quick Start

### Prerequisites
- Node.js 18+ (dengan npm)
- 8GB+ RAM untuk rendering
- GPU Chromium yang didukung (DirectX 11+ or OpenGL 2.0+)

### Installation & Development
```bash
cd video
npm install

# Start Remotion Studio (interactive preview & editing)
npm run studio

# Studio akan buka di http://localhost:3000
```

### Studio Navigation
- **Preview Mode**: Render komponen secara real-time
- **Timeline**: Lihat frame-accurate timing untuk semua animasi
- **Props Editor**: Ubah parameter yang dapat dikonfigurasi
- **Audio Sync**: Lihat SFX dan musik terintegrasi

---

## 🎵 Audio & Sound Effects

### Sound Effects Library

Video Anda mengintegrasikan 9 sound effects profesional yang disinkronkan frame-by-frame:

| SFX | Durasi | Usage | Volume | Timing |
|-----|--------|-------|--------|--------|
| `cinema-drone-opening.mp3` | ~6s | Ambience layer utama | 0.62 | Sepanjang opening |
| `cinema-score-film.mp3` | ~26s | Full orchestral score | 0.58 | Sepanjang film |
| `sfx-film-reel.mp3` | ~2.1s | 35mm film reel sound | 0.55/0.48 | Frame 0-68 |
| `sfx-riser-swell.mp3` | ~1.4s | Dramatic riser | 0.52/0.45 | Frame 30-72 |
| `sfx-boom-drop.mp3` | ~2.1s | Bass drop impact | 0.78 | Frame 54-134 |
| `sfx-whoosh-cinematic.mp3` | ~1.2s | Smooth transition | 0.52/0.4/0.55/0.58 | Multiple scenes |
| `sfx-ui-chime.mp3` | ~0.8s | UI/hierarchy accent | 0.48/0.5 | Pillar cuts & web apps |
| `sfx-camera-shutter.mp3` | ~0.7s | Photography shutter | 0.55/0.58 | Creative proofs montage |
| `sfx-final-resolve.mp3` | ~3.3s | Orchestral finale | 0.74 | Frame 334+ & 778+ |

### Audio Implementation

#### PortfolioOpening.tsx Sound Map
```typescript
// Opening cinematic drone (ambient layer)
<Audio src={staticFile('sfx/cinema-drone-opening.mp3')} volume={0.62} />

// Beat 1: Film leader (frames 0-68)
<Sequence from={0} durationInFrames={68}>
  <Audio src={staticFile('sfx/sfx-film-reel.mp3')} volume={0.55} />
</Sequence>

// Beat 2: Hero reveal (frames 54-134)
<Sequence from={54} durationInFrames={80}>
  <Audio src={staticFile('sfx/sfx-boom-drop.mp3')} volume={0.78} />
</Sequence>

// Beat 3: Pillars transitions (frames 184-287)
<Sequence from={184} durationInFrames={36}>
  <Audio src={staticFile('sfx/sfx-whoosh-cinematic.mp3')} volume={0.52} />
</Sequence>

// Beat 4: Final resolve (frames 334+)
<Sequence from={334} durationInFrames={100}>
  <Audio src={staticFile('sfx/sfx-final-resolve.mp3')} volume={0.74} />
</Sequence>
```

#### PortfolioFilmShowcase.tsx Sound Map
```typescript
// Full film score (ambient throughout)
<Audio src={staticFile('sfx/cinema-score-film.mp3')} volume={0.58} />

// Act I: Film leader + riser (frames 0-68, 6-48)
<Sequence from={0} durationInFrames={68}>
  <Audio src={staticFile('sfx/sfx-film-reel.mp3')} volume={0.48} />
</Sequence>

// Act II to III: Transitions (frame 162, 342)
<Sequence from={342} durationInFrames={36}>
  <Audio src={staticFile('sfx/sfx-whoosh-cinematic.mp3')} volume={0.58} />
</Sequence>

// Act III: Web App chimes (frames 350, 426, 506)
<Sequence from={350} durationInFrames={30}>
  <Audio src={staticFile('sfx/sfx-ui-chime.mp3')} volume={0.5} />
</Sequence>

// Act IV: Camera shutters for creative proofs (frames 590, 634, 682, 730)
<Sequence from={590} durationInFrames={20}>
  <Audio src={staticFile('sfx/sfx-camera-shutter.mp3')} volume={0.58} />
</Sequence>

// Act V: Final resolve (frames 778-888)
<Sequence from={778} durationInFrames={110}>
  <Audio src={staticFile('sfx/sfx-final-resolve.mp3')} volume={0.74} />
</Sequence>
```

### Audio Best Practices
- **Mix Levels**: Pastikan total waveform peaks tidak melebihi -3dB (headroom)
- **Crossfades**: Transitions antara SFX overlap 2-3 frame untuk smooth
- **Dynamic Range**: Keep ambient layers (drone, score) di -18dB, SFX di -12dB
- **Mono Compatibility**: Test di mono untuk memastikan spatial effects survive

---

## 🎨 Visual Effects & Cinematography

### Film-Grade Effects Stack

Semua efek visual terinspirasi dari sinematografi 35mm professional:

#### 1. **AnamorphicLetterbox** (2.39:1 Cinema Aspect Ratio)
```typescript
<AnamorphicLetterbox barHeight={106} fadeInFrames={20} />
```
- 2.39:1 aspect ratio dengan letterbox bars atas/bawah
- Smooth fade-in untuk membuka (20 frames)
- Subtle gradient border dengan glow effect

#### 2. **FilmGradeOverlay** (Color Science + Grain)
```typescript
<FilmGradeOverlay grainOpacity={0.08} warmth={0.19} />
```
- **Teal/Orange Split-Tone**: Spruce hijau di shadows, Amber hangat di highlights
- **Halation Bloom**: Warm glow effect menyerupai lens flare vintage
- **35mm Film Grain**: Procedural SVG turbulence untuk organic texture
- **Vignette Oval**: Deep cinematic darkening di edges
- **Flicker**: Subtle projector exposure flicker @ 24fps

#### 3. **AtmosphericBokeh** (Out-of-Focus Dust Particles)
```typescript
<AtmosphericBokeh intensity={0.95} />
```
- 9 procedural bokeh particles dengan warm/cool mix
- Smooth drift animation untuk depth
- Screen blend mode untuk cinematic glow

#### 4. **AnamorphicFlare** (Lens Artifact)
```typescript
<AnamorphicFlare 
  triggerFrame={56} 
  duration={34} 
  yPercent={42}
  color="rgba(217, 167, 106, 0.72)"
/>
```
- Horizontal anamorphic lens flare sweep
- Gradient center dengan glow halo
- Triggered pada scene transitions untuk emphasis

#### 5. **ChromaticCutPulse** (Chromatic Aberration on Cuts)
```typescript
<ChromaticCutPulse triggerFrame={54} duration={14} />
```
- Inset chromatic aberration saat cuts terjadi
- Red fringe kanan, cyan kiri untuk dynamic energy
- Short 12-14 frame burst untuk tidak overwhelm

#### 6. **LightLeakFlash** (Warm Light Leak)
```typescript
<LightLeakFlash triggerFrame={52} duration={22} />
```
- Warm amber light leak dengan radial gradient
- Screen blend mode untuk authentic film burn look
- Triggered pada major transitions

#### 7. **CameraShutterFlash** (Photography Snapshot)
```typescript
<CameraShutterFlash triggerFrame={590} duration={10} />
```
- Crisp white/amber shutter flash
- Used pada creative portfolio showcase
- Screen blend untuk natural highlight bloom

#### 8. **FilmLeaderCountdown** (35mm Countdown Leader)
```typescript
<FilmLeaderCountdown endFrame={58} />
```
- Authentic 35mm film leader countdown (03→02→01→GO)
- Professional cinema introduction
- 58 frame duration

#### 9. **CinemaHUD** (Director Information Overlay)
```typescript
<CinemaHUD
  chapterLabel="OPENING // FILM LEADER"
  reelLabel="OPENING REEL // 35MM ANAMORPHIC"
/>
```
- Technical film metadata display
- Updates chapter/act labels dynamically
- Professional broadcast look

### Animation Timing (Spring Physics)

Semua motion menggunakan Remotion `spring()` untuk natural physics:

```typescript
// Smooth pillar slide transition
const pillarSlideSpring = spring({
  frame: pillarLocalFrame,
  fps: 30,
  config: { damping: 18, stiffness: 135, mass: 0.75 }
});

// Config Guidelines:
// - damping: 15-25 (lower = bouncier, higher = damped)
// - stiffness: 90-150 (higher = snappier)
// - mass: 0.5-1.5 (affects overshoot)
```

### Color Palette

Semua warna dirancang untuk cinematic coherence:

```typescript
export const PALETTE = {
  bgBase: '#0C1112',           // Deep black base
  bgSurface: '#111718',        // Subtle lift
  bgCard: '#182022',           // Card elevation
  bgElevated: '#20292B',       // Highest elevation
  
  inkPrimary: '#EFF3F2',       // Off-white text
  inkSecondary: '#B4C0C2',     // Secondary text
  inkMuted: '#7C8A8C',         // Tertiary text
  
  sage: '#8EA184',             // Soft sage accent
  sageBright: '#A8BC9E',       // Bright sage
  mist: '#B2C3C4',             // Mist gray
  
  olive: '#4D543D',            // Deep olive
  amberWarm: '#D9A76A',        // Golden amber
  spruceDeep: '#102422',       // Deep teal
  
  lineSubtle: 'rgba(239, 243, 242, 0.12)',
  lineAccent: 'rgba(142, 161, 132, 0.45)',
};
```

---

## 🎬 Render Commands

### Single Composition Renders

**Portfolio Opening (15 seconds)**
```bash
npm run render:opening
# Output: out/portfolio-opening.mp4
# Format: 1920x1080 @ 30fps, h.264, ~15-20MB
# Time: ~2-3 minutes
```

**Portfolio Film Showcase (32 seconds)**
```bash
npm run render:film
# Output: out/portfolio-film.mp4
# Format: 1920x1080 @ 30fps, h.264, ~45-60MB
# Time: ~5-8 minutes
```

### Batch Render (Both Videos)
```bash
npm run render:all
# Renders both opening + film sequentially
# Total time: ~10-15 minutes (depending on hardware)
```

### Advanced Render Options

**High-Quality Export (ProRes 422 HQ)**
```bash
remotion render src/index.ts PortfolioOpening out/portfolio-opening-prores.mov \
  --codec prores \
  --props '{"quality":"hq"}'
# Better for professional color grading/mastering
# File size: ~300-400MB (larger file, higher quality)
```

**Ultra HD (4K @ 24fps - for archival)**
```bash
remotion render src/index.ts PortfolioOpening out/portfolio-opening-4k.mp4 \
  --width 3840 --height 2160 --fps 24 \
  --props '{"scale":2}'
# Upscaling dari 1080p template
# File size: ~100-150MB
```

**Low-Bitrate Web (Smaller Distribution)**
```bash
remotion render src/index.ts PortfolioOpening out/portfolio-opening-web.mp4 \
  --props '{"bitrate":"3M"}'
# For web streaming / social media
# File size: ~5-10MB
```

### Render Configuration (remotion.config.ts)
```typescript
import { Config } from '@remotion/cli/config';

// Existing config
Config.setVideoImageFormat('jpeg');      // JPEG frames (faster than PNG)
Config.setOverwriteOutput(true);         // Overwrite existing renders
Config.setChromiumOpenGlRenderer('angle'); // Use ANGLE for Windows OpenGL

// Additional optimization options
Config.setDotEnvLocation('.env.production');
Config.setConcurrency(4);                // Parallel Chromium processes
Config.setFrameRangeStart(0);            // Start from frame 0
Config.setFrameRangeEnd(450);            // PortfolioOpening duration
```

---

## 📁 Project Structure

```
video/
├── src/
│   ├── components/
│   │   └── FilmEffects.tsx           # 9 reusable cinematic effects
│   ├── compositions/
│   │   ├── PortfolioOpening.tsx      # 15s opening (450 frames)
│   │   └── PortfolioFilmShowcase.tsx # 32s full film (960 frames)
│   ├── fonts.ts                       # Google Fonts loader
│   ├── theme.ts                       # Design tokens & colors
│   ├── Root.tsx                       # Composition registry
│   └── index.ts                       # Entry point
├── public/
│   ├── fonts/                         # Preloaded .woff2 files
│   │   ├── JetBrainsMono-latin.woff2  # Mono font
│   │   └── PlusJakartaSans-latin.woff2 # Sans font
│   ├── media/                         # Image assets
│   │   ├── hero_director_portrait_*.jpg
│   │   ├── flashcard_*.jpg
│   │   ├── laku-*.png
│   │   ├── personal-instagram-*.jpg
│   │   └── image_*.png
│   └── sfx/                           # 9 audio files
│       ├── cinema-drone-opening.mp3
│       ├── cinema-score-film.mp3
│       ├── sfx-boom-drop.mp3
│       ├── sfx-camera-shutter.mp3
│       ├── sfx-film-reel.mp3
│       ├── sfx-final-resolve.mp3
│       ├── sfx-riser-swell.mp3
│       ├── sfx-ui-chime.mp3
│       └── sfx-whoosh-cinematic.mp3
├── out/                               # Render output directory
│   ├── portfolio-opening.mp4
│   └── portfolio-film.mp4
├── package.json                       # Dependencies
├── remotion.config.ts                 # Render config
├── tsconfig.json                      # TypeScript config
└── REMOTION_GUIDE.md                 # This file
```

### Media Asset Guidelines

| Asset | Specs | Optimization |
|-------|-------|-------------|
| JPG Photos | 1920×1080+ | Optimize to <300KB JPEG |
| PNG Graphics | 1920×1080+ | Use `imagemin-pngquant` for <50KB |
| Audio SFX | 48kHz, 16-bit | MP3 256kbps for quality/size balance |
| Fonts | .woff2 | Subset to used characters only |

---

## ⚡ Performance Tips

### Studio Preview Optimization
1. **Reduce preview framerate**: Komponen → Preview @ 24fps instead of 30fps
2. **Lower resolution playback**: 50% scale untuk faster scrubbing
3. **Mute audio** during editing untuk avoid latency

### Render Optimization

**GPU Rendering**
```bash
# Enable GPU acceleration (default: ANGLE on Windows)
Config.setChromiumOpenGlRenderer('angle');
```

**Parallel Rendering**
```bash
# Use all CPU cores (default: 4)
Config.setConcurrency(8);  # Adjust based on your system
```

**Selective Frame Rendering**
```bash
# Only render frames 100-200 for testing
remotion render src/index.ts PortfolioOpening out/test.mp4 \
  --frame-range 100 200
```

**Memory Management**
- Keep browser tab minimized during renders
- Close other applications
- Target max 8GB RAM usage
- Monitor with Windows Task Manager

### Chromium Troubleshooting

**"Chromium timeout"** → Increase timeout
```bash
remotion render ... --timeout 120  # 120 seconds per frame
```

**"Chromium crashed"** → Use different renderer
```bash
Config.setChromiumOpenGlRenderer('software');  # CPU fallback
```

**"Out of memory"** → Reduce concurrency
```bash
Config.setConcurrency(2);
```

---

## 🎯 Workflow: Edit → Preview → Render

### Development Loop
```bash
# 1. Start studio for interactive editing
npm run studio
# → Make changes to .tsx files
# → Live preview updates (HMR)

# 2. Test render (single frame)
remotion render src/index.ts PortfolioOpening out/test.mp4 --frame-range 0 1

# 3. Full render when satisfied
npm run render:opening
# → Check output/portfolio-opening.mp4

# 4. Iterate until happy, then:
npm run render:all
```

### Version Control
```bash
# Keep in .gitignore
out/
node_modules/
*.mp4
*.mov

# Commit these
src/
public/
package.json
remotion.config.ts
tsconfig.json
```

---

## 📚 Additional Resources

- **Remotion Docs**: https://www.remotion.dev/
- **Spring Physics Calculator**: https://www.remotion.dev/docs/spring/
- **Audio Sync Testing**: Import rendered video + raw SFX files into Audacity for analysis
- **Color Grading Reference**: DaVinci Resolve project templates with matching LUT

---

## 🚀 Deployment Options

### Social Media (1080p)
✅ Upload both videos to:
- YouTube (portfolio showcase playlist)
- LinkedIn (professional network)
- Instagram (Reels - requires 1:1 or 9:16 crop)
- TikTok (vertical 9:16 version)

### Professional Archive (ProRes)
✅ For color grading / post-production:
```bash
npm run render:prores  # Custom script you can add
```

### Web Embed (Optimized)
✅ Create web versions:
```bash
# Thumbnail (12-15MB)
remotion render src/index.ts PortfolioOpening out/portfolio-opening-web.mp4 \
  --bitrate 2M

# Then use with video player (HLS/DASH streaming)
```

---

**Last Updated**: 2026-12-08  
**Video Version**: 1.0.0  
**Remotion Version**: 4.0.286  
**Node Requirements**: 18.0.0+
