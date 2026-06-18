const canvas = document.getElementById("star-map");
const ctx = canvas.getContext("2d");

const hamburgerBtn = document.getElementById("hamburger-btn");
const mobileMenu = document.getElementById("mobile-menu");
const mobileMenuLinks = document.querySelectorAll(".mobile-menu a");

let width;
let height;
let dpr;

let rotationX = 0;
let rotationY = 0;

let targetRotationX = 0;
let targetRotationY = 0;

let isDragging = false;
let lastMouseX = 0;
let lastMouseY = 0;

const sphereRadius = 400;
const perspective = 350;

const backgroundStars = [];
const nebulas = [];

const copyEmailBtn = document.getElementById("copy-email-btn");
const copyEmailText = document.getElementById("copy-email-text");

const dragHint = document.getElementById("drag-hint");

//will add more over time
const constellations = [
  {
    name: "CASSIOPEIA",
    theta: -2.4,
    phi: -0.8,
    color: "#b388ff",
    points: [
      [0, 0],
      [45, 60],
      [95, 50],
      [150, 125],
      [200, 50],
    ],
  },
  {
    name: "CYGNUS",
    theta: -0.7,
    phi: -0.9,
    color: "#5aa8ff",
    points: [
      [0, 0],
      [-30, 20],
      [-60, 60],
      [-28, 50],
      [12, 30],
      [50, 90],
      [12, 30],
      [0, 0],
      [12, 30],
      [50, 10],
      [60, -20],
      [70, -30],
      [60, -20],

      [0, 0],
    ],
  },
  {
    name: "DRACO",
    theta: 0.8,
    phi: -0.85,
    color: "#ff8a65",
    points: [
      [0, 0],
      [-20, 50],
      [20, 52],
      [24, 24],
      [0, 0],
      [0, -200],
      [7, -230],
      [47, -224],
      [57, -200],
      [87, -80],
      [120, 0],
      [160, 40],
      [200, 40],
      [320, -45],
      [390, -135],
      [450, -175],
    ],
  },
  {
    name: "LYRA",
    theta: -2.1,
    phi: -0.15,
    color: "#57a022",
    points: [
      [0, 0],
      [-60, 40],
      [-20, 47],
      [35, 7],
      [55, -15],
      [65, 10],
      [35, 7],
      [0, 0],
    ],
  },
  {
    name: "PERSEUS",
    theta: -3.7,
    phi: 0.25,
    color: "#ffd166",
    points: [
      [0, 0],
      [10, 30],
      [-10, 30],
      [0, 0],
      [-10, 30],
      [-30, 60],
      [-50, 80],
      [-80, 82],
      [-84, 72],
      [-86, 60],
      [-70, 60],
      [-86, 60],
      [-84, 72],
      [-80, 82],
      [-50, 80],
      [-70, 130],
      [-70, 160],
      [-65, 180],
      [-48, 178],
      [-65, 180],
      [-70, 160],
      [-70, 130],
      [0, 120],
      [5, 140],
      [0, 120],
      [-2, 95],
      [-4, 60],
      [20, 55],
      [-4, 60],
      [10, 30],
    ],
  },
  {
    name: "ORION",
    theta: -2.0,
    phi: 0.8,
    color: "#6ea8ff",
    points: [
      [0, 0],
      [30, -15],
      [60, -30],
      [100, -130],
      [70, -200],
      [-50, -150],
      [0, 0],
      [-50, 120],
      [90, 100],
      [60, -30],
    ],
  },
  {
    name: "URSA MAJOR",
    theta: -1.3,
    phi: -0.2,
    color: "#ff7ad9",
    points: [
      [0, 0],
      [10, 40],
      [50, 40],
      [60, 0],
      [0, 0],
      [-30, -20],
      [-60, -25],
      [-90, -27],
    ],
  },
  {
    name: "PEGASUS",
    theta: 1.4,
    phi: 0.35,
    color: "#0b6219",
    points: [
      [-20, 0],
      [-30, 50],
      [10, 70],
      [30, 80],
      [70, 95],
      [85, 75],
      [70, 95],
      [30, 80],
      [10, 70],
      [25, 20],
      [50, 5],
      [80, -8],
      [50, 5],
      [25, 20],
      [40, 35],
      [65, 32],
      [90, 33],
      [65, 32],
      [40, 35],
      [25, 20],
      [-20, 0],
    ],
  },

  {
    name: "AQUILA",
    theta: 0.9,
    phi: 0.9,
    color: "#ffcc70",
    points: [
      [0, 0],
      [-30, -50],
      [-35, -40],
      [-38, -28],
      [-35, -40],
      [-30, -50],
      [0, 0],
      [-100, 20],
      [-40, 30],
      [20, 60],
      [0, 0],
      [50, -80],
      [60, -82],
      [50, -80],
      [20, 60],
    ],
  },

  {
    name: "SCORPIUS",
    theta: 2.8,
    phi: 1.55,
    color: "#ff5c8a",
    points: [
      [-5, 40],
      [-4, 23],
      [0, 0],
      [0, -30],
      [0, 0],

      [30, 35],
      [40, 60],
      [60, 95],
      [100, 140],
      [170, 180],
      [235, 175],
      [225, 145],
      [185, 135],
      [220, 120],
    ],
  },
  {
    name: "LEO",
    theta: 1.9,
    phi: 0.75,
    color: "#ffd166",
    points: [
      [0, 0],
      [-80, 10],
      [-120, 60],
      [-70, 40],
      [40, 35],
      [30, 10],
      [0, 0],
      [0, -30],
      [30, -55],
      [50, -35],
    ],
  },
  {
    name: "TAURUS",
    theta: -1.2,
    phi: 0.25,
    color: "#ffb86b",
    points: [
      [0, 0],
      [-10, -20],
      [-70, -50],
      [-10, -20],
      [0, 0],
      [-20, 7],
      [-80, -15],
      [-20, 7],
      [0, 0],
      [25, 15],
      [70, 25],
      [30, 50],
      [70, 25],
      [76, 27],
      [65, 60],
    ],
  },

  {
    name: "SAGITTARIUS",
    theta: 2.6,
    phi: -0.45,
    color: "#c084fc",
    points: [
      [-35, 30],
      [-55, 25],
      [-70, 40],
      [-60, 50],
      [-35, 30],
      [0, 60],
      [20, 58],
      [-5, 85],
      [3, 110],
      [-5, 85],
      [0, 60],
      [-5, 85],
      [-60, 50],
      [-35, 30],
      [8, 20],
      [30, -5],
      [8, 20],
      [0, 60],
    ],
  },
  {
    name: "CANIS MAJOR",
    theta: -2.9,
    phi: -0.35,
    color: "#20faa3",
    points: [
      [0, 0],
      [-30, 15],
      [-55, 1],
      [-40, -30],
      [-30, 15],
      [0, 0],
      [70, 10],
      [30, 25],
      [-10, 70],
      [-10, 100],
      [-25, 90],
      [-40, 75],
      [-70, 110],
      [-40, 75],
      [-30, 55],
      [-15, 30],
      [0, 0],
    ],
  },
  {
    name: "VIRGO",
    theta: 0.45,
    phi: 0.15,
    color: "#8e86f5",
    points: [
      [0, 0],
      [-40, 10],
      [-50, 50],
      [15, 30],
      [0, 0],
      [5, -40],
      [0, 0],
      [-40, 10],
      [-70, -10],
      [-100, -20],
      [-70, -10],
      [-40, 10],
      [-50, 50],
      [-100, 30],
      [-105, 15],
      [-120, 10],
      [-105, 15],
      [-100, 30],
      [-50, 50],
      [15, 30],
      [50, 40],
      [110, 15],
    ],
  },

  {
    name: "BOOTES",
    theta: 0.2,
    phi: 0.7,
    color: "#a81d28",
    points: [
      [0, 0],
      [-20, -20],
      [-40, 10],
      [-17, 40],
      [5, 65],
      [-20, 80],
      [5, 65],
      [22, 68],
      [5, 65],
      [-4, 20],
      [0, 0],
      [5, -50],
      [0, -70],
      [10, -70],
      [5, -50],
    ],
  },
  {
    name: "CORONA",
    theta: 1.65,
    phi: -0.75,
    color: "#f0abfc",
    points: [
      [0, 0],
      [10, 40],
      [40, 50],
      [70, 52],
      [100, 48],
      [110, 30],
      [108, 0],
    ],
  },

  {
    name: "CENTAURUS",
    theta: 1.1,
    phi: -0.3,
    color: "#fca5a5",
    points: [
      [13, 60],
      [25, 30],
      [45, 10],
      [55, -10],
      [95, 10],
      [55, -10],
      [45, 10],
      [25, 30],
      [0, 0],
      [-20, 20],
      [10, 35],
      [-37, 50],
      [-60, 52],
      [-37, 50],
      [10, 35],
      [13, 60],
      [20, 100],
      [0, 140],
      [-20, 150],
      [0, 140],
      [20, 100],
      [70, 80],
      [80, 90],
      [95, 95],
      [125, 130],
      [95, 95],
      [80, 90],
      [85, 107],
      [95, 150],
      [85, 107],
      [80, 90],
      [70, 80],
      [13, 60],
    ],
  },

  {
    name: "ARIES",
    theta: -0.05,
    phi: 0.25,
    color: "#fbbf24",
    points: [
      [0, 0],
      [-70, -40],
      [0, 0],
      [30, 30],
      [35, 50],
    ],
  },
  {
    name: "CAPRICORNUS",
    theta: 2.15,
    phi: 0.1,
    color: "#60a5fa",
    points: [
      [0, 0],
      [65, -25],
      [61, -10],
      [54, 10],
      [40, 50],
      [35, 63],
      [0, 55],
      [-20, 50],
      [-70, -5],
      [-60, -3],
      [0, 0],
    ],
  },
];

hamburgerBtn.addEventListener("click", function () {
  hamburgerBtn.classList.toggle("open");
  mobileMenu.classList.toggle("open");
});

mobileMenuLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    hamburgerBtn.classList.remove("open");
    mobileMenu.classList.remove("open");
  });
});

// Make constellation background --------------------------------------------------
function resizeCanvas() {
  dpr = window.devicePixelRatio || 1;
  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  canvas.style.width = width + "px";
  canvas.style.height = height + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function createBackgroundStars() {
  backgroundStars.length = 0;

  for (let i = 0; i < 750; i++) {
    backgroundStars.push({
      theta: Math.random() * Math.PI * 2,
      phi: Math.random() * Math.PI - Math.PI / 2,
      radius: sphereRadius,
      size: Math.random() * 2.2 + 0.8,
      opacity: Math.random() * 0.7 + 0.35,
      color: chooseStarColor(),
      twinkleSpeed: Math.random() * 0.001 + 0.0005,
    });
  }
}

function createNebulas() {
  nebulas.length = 0;

  for (let i = 0; i < 8; i++) {
    nebulas.push({
      theta: Math.random() * Math.PI * 2,
      phi: Math.random() * Math.PI - Math.PI / 2,
      radius: sphereRadius,
      size: Math.random() * 260 + 260,
      color: chooseStarColor(),
      opacity: Math.random() * 0.16 + 0.08,
    });
  }
}

function chooseStarColor() {
  const colors = [
    "#ffffff",
    "#8eeeff",
    "#5aa8ff",
    "#a78bfa",
    "#ff8df3",
    "#ffd166",
    "#ff8a65",
  ];

  return colors[Math.floor(Math.random() * colors.length)];
}

function sphereToXYZ(theta, phi, radius) {
  return {
    x: radius * Math.cos(phi) * Math.cos(theta),
    y: radius * Math.sin(phi),
    z: radius * Math.cos(phi) * Math.sin(theta),
  };
}

function rotatePoint(point) {
  let x = point.x;
  let y = point.y;
  let z = point.z;

  const cosY = Math.cos(rotationY);
  const sinY = Math.sin(rotationY);

  let x1 = x * cosY - z * sinY;
  let z1 = x * sinY + z * cosY;

  const cosX = Math.cos(rotationX);
  const sinX = Math.sin(rotationX);

  let y1 = y * cosX - z1 * sinX;
  let z2 = y * sinX + z1 * cosX;

  return {
    x: x1,
    y: y1,
    z: z2,
  };
}

function project(point) {
  if (point.z <= 80) {
    return null;
  }

  const scale = perspective / point.z;

  return {
    x: width / 2 + point.x * scale,
    y: height / 2 + point.y * scale,
    scale: scale,
  };
}

function drawBackgroundStars(time) {
  for (let i = 0; i < backgroundStars.length; i++) {
    const star = backgroundStars[i];

    const point3D = sphereToXYZ(star.theta, star.phi, star.radius);
    const rotated = rotatePoint(point3D);
    const projected = project(rotated);

    if (!projected) continue;

    const twinkle = Math.sin(time * star.twinkleSpeed + i) * 0.25 + 0.75;
    const alpha = star.opacity * twinkle;

    ctx.beginPath();
    ctx.fillStyle = hexToRgba(star.color, alpha);
    ctx.arc(
      projected.x,
      projected.y,
      Math.max(0.8, star.size * projected.scale),
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
}

function drawNebulas() {
  for (const nebula of nebulas) {
    const point3D = sphereToXYZ(nebula.theta, nebula.phi, nebula.radius);
    const rotated = rotatePoint(point3D);
    const projected = project(rotated);

    if (!projected) continue;

    const radius = nebula.size * projected.scale;

    const gradient = ctx.createRadialGradient(
      projected.x,
      projected.y,
      0,
      projected.x,
      projected.y,
      radius,
    );

    gradient.addColorStop(0, hexToRgba(nebula.color, nebula.opacity));
    gradient.addColorStop(0.45, hexToRgba(nebula.color, nebula.opacity * 0.35));
    gradient.addColorStop(1, hexToRgba(nebula.color, 0));

    ctx.beginPath();
    ctx.fillStyle = gradient;
    ctx.arc(projected.x, projected.y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawConstellations(time) {
  const sortedConstellations = [...constellations].sort(function (a, b) {
    const aPoint = rotatePoint(sphereToXYZ(a.theta, a.phi, sphereRadius));
    const bPoint = rotatePoint(sphereToXYZ(b.theta, b.phi, sphereRadius));

    return bPoint.z - aPoint.z;
  });

  for (const constellation of sortedConstellations) {
    drawConstellation(constellation, time);
  }
}

function drawConstellation(constellation, time) {
  const center3D = sphereToXYZ(
    constellation.theta,
    constellation.phi,
    sphereRadius,
  );

  const rotatedCenter = rotatePoint(center3D);
  const projectedCenter = project(rotatedCenter);
  if (!projectedCenter) return;

  const visibility = getVisibility(rotatedCenter.z);

  if (visibility <= 0.05) return;

  const movementX = Math.sin(time * 0.0004 + constellation.theta) * 2;
  const movementY = Math.cos(time * 0.0005 + constellation.phi) * 2;

  const scale = projectedCenter.scale * 0.75;

  const baseX = projectedCenter.x + movementX;
  const baseY = projectedCenter.y + movementY;

  drawConstellationLines(constellation, baseX, baseY, scale, visibility);
  drawConstellationStars(constellation, baseX, baseY, scale, visibility, time);
  drawConstellationLabel(constellation, baseX, baseY, scale, visibility);
}

function getVisibility(z) {
  if (z <= 80) return 0;

  return Math.min(1, z / sphereRadius);
}

function drawConstellationLines(
  constellation,
  baseX,
  baseY,
  scale,
  visibility,
) {
  ctx.strokeStyle = hexToRgba(constellation.color, 0.65 * visibility);
  ctx.lineWidth = Math.max(0.5, 1.2 * scale);

  ctx.beginPath();

  for (let i = 0; i < constellation.points.length; i++) {
    const point = constellation.points[i];

    const x = baseX + point[0] * scale;
    const y = baseY + point[1] * scale;

    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }

  ctx.stroke();
}

function drawConstellationStars(
  constellation,
  baseX,
  baseY,
  scale,
  visibility,
  time,
) {
  for (let i = 0; i < constellation.points.length; i++) {
    const point = constellation.points[i];

    const x = baseX + point[0] * scale;
    const y = baseY + point[1] * scale;

    const pulse = Math.sin(time * 0.002 + i) * 0.4 + 1.1;
    const starSize = 3.2 * scale * pulse;

    ctx.beginPath();
    ctx.fillStyle = hexToRgba(constellation.color, visibility);
    ctx.shadowColor = constellation.color;
    ctx.shadowBlur = 18 * scale * visibility;
    ctx.arc(x, y, starSize, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0;

    ctx.beginPath();
    ctx.fillStyle = hexToRgba("#ffffff", visibility);
    ctx.arc(x, y, Math.max(0.8, 1.1 * scale), 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawConstellationLabel(
  constellation,
  baseX,
  baseY,
  scale,
  visibility,
) {
  const labelX = baseX + 12 * scale;
  const labelY = baseY - 30 * scale;

  ctx.font = `${Math.max(10, 15 * scale)}px monospace`;
  ctx.fillStyle = hexToRgba(constellation.color, visibility);
  ctx.fillText(constellation.name, labelX, labelY);

  ctx.strokeStyle = hexToRgba(constellation.color, 0.45 * visibility);
  ctx.lineWidth = Math.max(0.5, 1 * scale);

  ctx.beginPath();
  ctx.arc(labelX + 55 * scale, labelY + 10 * scale, 2 * scale, 0, Math.PI * 2);
  ctx.fillStyle = hexToRgba(constellation.color, visibility);
  ctx.fill();
}

function animate(time) {
  ctx.clearRect(0, 0, width, height);

  rotationX += (targetRotationX - rotationX) * 0.06;
  rotationY += (targetRotationY - rotationY) * 0.06;

  targetRotationY += 0.00015;

  drawNebulas();
  drawBackgroundStars(time);
  drawConstellations(time);

  requestAnimationFrame(animate);
}

function hexToRgba(hex, alpha) {
  const cleanHex = hex.replace("#", "");

  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/* MOUSE DRAG */
canvas.addEventListener("mousedown", function (event) {
  isDragging = true;
  lastMouseX = event.clientX;
  lastMouseY = event.clientY;
});

window.addEventListener("mousemove", function (event) {
  if (!isDragging) return;

  const dx = event.clientX - lastMouseX;
  const dy = event.clientY - lastMouseY;

  targetRotationY += dx * 0.004;
  targetRotationX -= dy * 0.004;

  targetRotationX = Math.max(-1.1, Math.min(1.1, targetRotationX));

  lastMouseX = event.clientX;
  lastMouseY = event.clientY;
});

window.addEventListener("mouseup", function () {
  isDragging = false;
});

/* TOUCH DRAG */
canvas.addEventListener("touchstart", function (event) {
  isDragging = true;
  lastMouseX = event.touches[0].clientX;
  lastMouseY = event.touches[0].clientY;
});

window.addEventListener("touchmove", function (event) {
  if (!isDragging) return;

  const dx = event.touches[0].clientX - lastMouseX;
  const dy = event.touches[0].clientY - lastMouseY;

  targetRotationY += dx * 0.004;
  targetRotationX -= dy * 0.004;

  targetRotationX = Math.max(-1.1, Math.min(1.1, targetRotationX));

  lastMouseX = event.touches[0].clientX;
  lastMouseY = event.touches[0].clientY;
});

window.addEventListener("touchend", function () {
  isDragging = false;
});

window.addEventListener("resize", function () {
  resizeCanvas();
});

// SAY HI BUTTON STUFF (temporary) ---------------------------------------------------------

copyEmailBtn.addEventListener("click", async function () {
  try {
    await navigator.clipboard.writeText("gillhardeepkaur2000@gmail.com");

    copyEmailText.textContent = "Email copied!";

    setTimeout(function () {
      copyEmailText.textContent = "Say hi";
    }, 2000);
  } catch (error) {
    copyEmailText.textContent = "Copy failed";

    setTimeout(function () {
      copyEmailText.textContent = "Say hi";
    }, 2000);
  }
});

setTimeout(function () {
  dragHint.classList.add("hide");

  setTimeout(function () {
    dragHint.remove();
  }, 1000);
}, 5000);

resizeCanvas();
createNebulas();
createBackgroundStars();
requestAnimationFrame(animate);
