<template>
  <div class="background-decor" aria-hidden="true">
    <svg
      class="decor-svg"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      focusable="false"
    >
      <defs>
        <radialGradient id="decor-glow-top" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#27a4cc" stop-opacity="0.32" />
          <stop offset="100%" stop-color="#27a4cc" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="decor-glow-bottom" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#72e5df" stop-opacity="0.2" />
          <stop offset="100%" stop-color="#72e5df" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="decor-line" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#72e5df" />
          <stop offset="100%" stop-color="#27a4cc" />
        </linearGradient>
        <pattern id="decor-dots" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.3" fill="#70dedb" fill-opacity="0.22" />
        </pattern>
      </defs>

      <ellipse cx="1350" cy="120" rx="520" ry="360" fill="url(#decor-glow-top)" />
      <ellipse cx="180" cy="820" rx="480" ry="340" fill="url(#decor-glow-bottom)" />
      <rect width="1600" height="900" fill="url(#decor-dots)" />

      <g class="decor-network decor-network-top">
        <path
          d="M1280 180 L1130 90 M1280 180 L1420 80 M1280 180 L1480 270 M1280 180 L1300 340"
          fill="none"
          stroke="url(#decor-line)"
          stroke-width="2.5"
          stroke-linecap="round"
          opacity="0.3"
        />
        <g fill="#10243a" stroke="#70dedb" stroke-width="4" opacity="0.7">
          <circle cx="1280" cy="180" r="15" />
          <circle cx="1130" cy="90" r="11" />
          <circle cx="1420" cy="80" r="11" />
          <circle cx="1480" cy="270" r="11" />
          <circle cx="1300" cy="340" r="11" />
        </g>
      </g>

      <g class="decor-network decor-network-bottom">
        <path
          d="M210 760 L90 640 M210 760 L340 640 M210 760 L310 880 M210 760 L120 860"
          fill="none"
          stroke="url(#decor-line)"
          stroke-width="2.5"
          stroke-linecap="round"
          opacity="0.25"
        />
        <g fill="#10243a" stroke="#27a4cc" stroke-width="4" opacity="0.65">
          <circle cx="210" cy="760" r="15" />
          <circle cx="90" cy="640" r="11" />
          <circle cx="340" cy="640" r="11" />
          <circle cx="310" cy="880" r="11" />
          <circle cx="120" cy="860" r="11" />
        </g>
      </g>

      <g class="decor-arcs" fill="none" stroke="url(#decor-line)" stroke-linecap="round">
        <path d="M-60 520 C 320 380, 560 660, 900 520 S 1480 360, 1700 480" opacity="0.14" />
        <path d="M-60 600 C 360 470, 640 740, 980 600 S 1520 460, 1700 560" opacity="0.1" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.background-decor {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.decor-svg {
  width: 100%;
  height: 100%;
}

.decor-network,
.decor-arcs {
  transform-origin: center;
  will-change: transform;
}

.decor-network-top {
  animation: drift 18s ease-in-out infinite alternate;
}

.decor-network-bottom {
  animation: drift 22s ease-in-out infinite alternate-reverse;
}

.decor-arcs {
  animation: sway 26s ease-in-out infinite alternate;
}

@keyframes drift {
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(-14px, 10px, 0);
  }
}

@keyframes sway {
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(16px, -8px, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .decor-network,
  .decor-arcs {
    animation: none;
  }
}
</style>
