# AI Memory - Personal Website Project

## Current Status
- **Phase**: 3 Complete + Post-MVP optimizations done
- **Status**: MVP functional with loading screen, code splitting, data flow arcs, mobile responsive

## Architecture Decisions
- Astro 5.17.1 + React 19 Islands for SSG + interactive 3D
- Three.js 0.182 via R3F 9.5, no direct Three.js imperative code
- Tailwind CSS v4 via `@tailwindcss/vite` (NOT @astrojs/tailwind — deprecated)
- Zustand 5 for global state (theme, camera, selection)
- Custom GLSL shaders for wireframe grid overlay (2 files: vert + frag)
- `client:only="react"` on single `<App>` wrapper (NOT multiple islands — causes duplicate React instances)
- vite-plugin-glsl for GLSL imports
- React.lazy code splitting for EarthScene (Three.js loads separately)

## Key Learnings
- Multiple `client:only="react"` components create separate React roots → Zustand store NOT shared → merge into single `<App>` island
- Grid overlay LINE_WIDTH=0.04 and opacity=0.35 needed for visibility against textured surface
- Vertex offset `normal * 0.002` prevents z-fighting between texture mesh and grid overlay
- Texture source: Solar System Scope (CC BY 4.0), 2K resolution (~700KB total)
- Astro's build system ignores Vite `manualChunks` config — use React.lazy for code splitting instead
- `useProgress` from drei pulls three.js into main chunk — use store-based loading state to keep LoadingScreen lightweight

## Earth Rendering
- Light mode: Topographic texture + faint gray grid overlay + light background
- Dark mode: Night lights texture + cyan grid overlay + star field + dark background
- Manual theme toggle, initial follows system preference + localStorage persistence

## File Structure Summary
- `src/components/App.tsx` — Single React island entry point (lazy loads EarthScene)
- `src/components/canvas/` — TechEarth, EarthScene, StarField, LocationMarkers, CameraRig, DataFlowLines
- `src/components/overlay/` — Annotations (drei Html)
- `src/components/ui/` — ThemeToggle, HUD, LoadingScreen
- `src/store/useAppStore.ts` — Zustand global state
- `src/hooks/useEarthControls.ts` — flyToLocation/resetView
- `src/lib/geo.ts` — latLonToVector3, getCameraPositionForLocation
- `src/shaders/` — grid-overlay.vert.glsl, grid-overlay.frag.glsl

## Build Output
- EarthScene chunk: ~533KB (Three.js + R3F + drei, lazy loaded)
- App chunk: ~507KB (framer-motion + shared deps, immediate)
- React chunk: ~185KB (React + ReactDOM)
- LoadingScreen shows immediately while EarthScene loads in background

## Deployment
- GitHub Pages (user page: `<username>.github.io`)
- Static output, deployed via `withastro/action` + pnpm
- `site` in astro.config.mjs commented out until username known

## Responsive Design
- HUD: `safe-area-inset-bottom` for iPhone, smaller gap on mobile
- ThemeToggle: 44px touch target on mobile, 40px on desktop
- Annotations: narrower card (w-48) on mobile, w-56 on desktop
- BaseLayout: `viewport-fit=cover` for notch support

## Git Commits
1. `cd21d01` — feat: complete 3D portfolio MVP with interactive earth globe
2. `208a664` — feat: add animated data flow arcs and mobile responsive polish

## Next Steps (Future)
- Set up GitHub repo (`JS.github.io`) and deploy
- Add more location details and content
- Performance profiling on mobile devices
