import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

/**
 * Ngũ Trảo Kim Long — Live Animated 3D Dragon Character Stage (Three.js)
 * Loads the rigged KangJinLong `.glb` character, cycles poses 4 -> 6 -> 7 smoothly,
 * applies uniform forged imperial-gold PBR lighting & environment reflections,
 * locks boss root-motion to the spine centroid, and glides smoothly with page scroll.
 */
export function initDragon3D(container, options = {}) {
  if (!container) return null;

  const modelUrl = options.modelUrl || './assets/dragon.glb';
  const originEl = options.originEl || null;
  const onProgress = typeof options.onProgress === 'function' ? options.onProgress : null;
  const onError = typeof options.onError === 'function' ? options.onError : null;
  const onContextLost = typeof options.onContextLost === 'function' ? options.onContextLost : null;
  const onReady = typeof options.onReady === 'function' ? options.onReady : null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    32,
    container.clientWidth / Math.max(container.clientHeight, 1),
    0.1,
    120
  );
  camera.position.set(0, 0.35, 11.8);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.localClippingEnabled = true;
  container.appendChild(renderer.domElement);

  // ---------------------------------------------------------------------------
  // 1. Studio PMREM Metallic Reflection Room + 3-Point Imperial Lighting
  // ---------------------------------------------------------------------------
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#0c1018');
  const panelGeo = new THREE.PlaneGeometry(12, 12);
  [
    { pos: [7, 8, 7], rot: [0.6, -0.7, 0], color: '#fff0c2', intensity: 4.5 },
    { pos: [-8, 4, 6], rot: [0.2, 0.9, 0], color: '#bdd6f5', intensity: 3.0 },
    { pos: [0, -8, 5], rot: [-1.2, 0, 0], color: '#d49a35', intensity: 2.5 },
    { pos: [0, 6, -9], rot: [0.3, 0, 0], color: '#ffe399', intensity: 3.5 },
  ].forEach((p) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(p.color).multiplyScalar(p.intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(panelGeo, mat);
    mesh.position.set(...p.pos);
    mesh.rotation.set(...p.rot);
    envScene.add(mesh);
  });
  const envRT = pmrem.fromScene(envScene, 0.04);
  scene.environment = envRT.texture;
  pmrem.dispose();

  scene.add(new THREE.AmbientLight('#273144', 0.85));

  const keyLight = new THREE.DirectionalLight('#ffe4a3', 3.0);
  keyLight.position.set(5, 7, 7);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight('#9ec2f2', 2.4);
  rimLight.position.set(-6, 3, -5);
  scene.add(rimLight);

  const underLight = new THREE.PointLight('#e5a535', 5.0, 18);
  underLight.position.set(1, -3.5, 4);
  scene.add(underLight);

  const root = new THREE.Group();
  scene.add(root);

  // ---------------------------------------------------------------------------
  // 2. Floating Forged-Gold Embers
  // ---------------------------------------------------------------------------
  const PARTICLE_COUNT = 95;
  const pPos = new Float32Array(PARTICLE_COUNT * 3);
  const pSeeds = new Float32Array(PARTICLE_COUNT);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 14.0;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 8.5;
    pPos[i * 3 + 2] = (Math.random() - 0.4) * 4.0;
    pSeeds[i] = Math.random() * Math.PI * 2;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));

  const spriteCanvas = document.createElement('canvas');
  spriteCanvas.width = 32;
  spriteCanvas.height = 32;
  const sctx = spriteCanvas.getContext('2d');
  const sg = sctx.createRadialGradient(16, 16, 1, 16, 16, 16);
  sg.addColorStop(0, 'rgba(255, 240, 185, 1)');
  sg.addColorStop(0.45, 'rgba(224, 174, 72, 0.65)');
  sg.addColorStop(1, 'rgba(224, 174, 72, 0)');
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 32, 32);
  const spriteTex = new THREE.CanvasTexture(spriteCanvas);

  const pMat = new THREE.PointsMaterial({
    map: spriteTex,
    size: 0.11,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // ---------------------------------------------------------------------------
  // 3. Load Rigged & Animated KangJinLong 3D Character (`./assets/dragon.glb`)
  // ---------------------------------------------------------------------------
  const POSE_SEQUENCE = [3, 5, 6]; // Poses 4, 6, 7 sequentially
  const CROSSFADE_SEC = 0.9;
  const PLAY_SPEED = 0.52;

  let mixer = null;
  let clips = [];
  let currentAction = null;
  let seqPos = 0;
  let transitionQueued = false;
  let dragonMaterials = [];
  let dragonModel = null;
  let dragonPivot = null;
  let trackedBones = [];
  let waveBones = [];
  const restRotations = new Map();
  const tempBonePos = new THREE.Vector3();
  const avgBonePos = new THREE.Vector3();
  const smoothOffset = new THREE.Vector3();

  // Portal emergence state: dragon glides straight & sleek HEAD-FIRST -> TAIL out of the avatar
  const SUMMON_DURATION = 4.2;
  let summonActive = false;
  let summonElapsed = 0;
  const summonOrigin = new THREE.Vector3(-2.8, 1.35, 0);
  // Clipping plane placed at the avatar center: keeps everything left of portal hidden until it crosses right
  const portalPlane = new THREE.Plane(new THREE.Vector3(1, 0, 0), 2.8);

  function setPortalClipping(enabled) {
    dragonMaterials.forEach(({ mat }) => {
      mat.clippingPlanes = enabled ? [portalPlane] : [];
      mat.needsUpdate = true;
    });
  }

  function computeAvatarWorldOrigin() {
    if (!originEl) return;
    const rect = originEl.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const ndcX = (cx / Math.max(window.innerWidth, 1)) * 2 - 1;
    const ndcY = -(cy / Math.max(window.innerHeight, 1)) * 2 + 1;
    const vec = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(camera);
    const dir = vec.sub(camera.position).normalize();
    const dist = -camera.position.z / dir.z;
    summonOrigin.copy(camera.position).add(dir.multiplyScalar(dist));
    // Plane equation: normal.dot(P) + constant >= 0  =>  1 * x + (-origin.x) >= 0  =>  x >= origin.x
    portalPlane.constant = -summonOrigin.x;
  }

  function applyGoldMaterial() {
    dragonMaterials.forEach(({ mat, isEye, hasAlpha, origMap }) => {
      if (isEye) {
        if (mat.color) mat.color.set('#ffdf78');
        if ('emissive' in mat) mat.emissive.set('#ffae19');
        if ('emissiveIntensity' in mat) mat.emissiveIntensity = 1.6;
      } else {
        mat.map = hasAlpha ? origMap : null;
        mat.metalnessMap = null;
        mat.roughnessMap = null;
        if (mat.color) mat.color.set(hasAlpha ? '#f2c75c' : '#dfa93d');
        if ('metalness' in mat) mat.metalness = hasAlpha ? 0.78 : 0.90;
        if ('roughness' in mat) mat.roughness = hasAlpha ? 0.30 : 0.25;
        if ('envMapIntensity' in mat) mat.envMapIntensity = 1.55;
      }
      mat.needsUpdate = true;
    });
  }

  function playSequenceAt(position) {
    if (!mixer || clips.length === 0) return;
    seqPos = ((position % POSE_SEQUENCE.length) + POSE_SEQUENCE.length) % POSE_SEQUENCE.length;
    const clipIdx = Math.min(POSE_SEQUENCE[seqPos], clips.length - 1);
    const nextAction = mixer.clipAction(clips[clipIdx]);
    nextAction.reset();
    nextAction.setLoop(THREE.LoopOnce, 1);
    nextAction.clampWhenFinished = true;
    nextAction.timeScale = PLAY_SPEED;
    nextAction.play();

    if (currentAction && currentAction !== nextAction) {
      currentAction.crossFadeTo(nextAction, CROSSFADE_SEC, true);
    }
    currentAction = nextAction;
    transitionQueued = false;
  }

  const gltfLoader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/');
  gltfLoader.setDRACOLoader(dracoLoader);

  gltfLoader.load(
    modelUrl,
    (gltf) => {
      const model = gltf.scene;

      model.traverse((child) => {
        if (child.isMesh) {
          child.frustumCulled = false;
          const mats = Array.isArray(child.material) ? child.material : [child.material];
          mats.forEach((m) => {
            if (!m) return;
            dragonMaterials.push({
              mat: m,
              isEye: /eye/i.test(m.name || child.name || ''),
              hasAlpha: Boolean(
                m.transparent || m.alphaTest > 0 || m.alphaMap || /qi|fin|hair|mane/i.test(m.name || '')
              ),
              origMap: m.map || null,
            });
          });
        }
      });

      applyGoldMaterial();

      model.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      const sphere = box.getBoundingSphere(new THREE.Sphere());
      const radius = Math.max(sphere.radius, 0.001);
      const scale = 3.1 / radius;

      model.position.sub(center);

      const allBones = [];
      model.traverse((child) => {
        if (child.isBone) {
          allBones.push(child);
          restRotations.set(child, child.quaternion.clone());
          const n = (child.name || '').toLowerCase();
          if (/^(neck_|spine_|tail_)/.test(n)) {
            waveBones.push(child);
          }
        }
      });
      if (allBones.length > 0) {
        const step = Math.max(1, Math.floor(allBones.length / 12));
        for (let i = 0; i < allBones.length; i += step) {
          trackedBones.push(allBones[i]);
        }
      }

      const pivot = new THREE.Group();
      pivot.add(model);
      pivot.scale.setScalar(scale);
      root.add(pivot);

      dragonModel = model;
      dragonPivot = pivot;

      clips = gltf.animations || [];
      if (clips.length > 0) {
        mixer = new THREE.AnimationMixer(model);
        playSequenceAt(0);
        mixer.update(0.01);
        pivot.updateMatrixWorld(true);
        if (trackedBones.length > 0) {
          avgBonePos.set(0, 0, 0);
          trackedBones.forEach((b) => {
            b.getWorldPosition(tempBonePos);
            pivot.worldToLocal(tempBonePos);
            avgBonePos.add(tempBonePos);
          });
          avgBonePos.divideScalar(trackedBones.length);
          smoothOffset.copy(avgBonePos);
          model.position.sub(smoothOffset);
        }
      }

      renderer.compile(scene, camera);

      // Start slow head-to-tail portal emergence straight out of the avatar medallion
      computeAvatarWorldOrigin();
      if (!reducedMotion) {
        summonActive = true;
        summonElapsed = 0;
        pulseEnergy = 1.4;
        setPortalClipping(true);
        root.position.set(summonOrigin.x - 2.3, summonOrigin.y, 0);
        root.scale.setScalar(0.68);
      }

      container.classList.add('is-ready');
      if (onReady) onReady({ clipCount: clips.length });
    },
    (xhr) => {
      if (onProgress && xhr.total > 0) {
        onProgress(Math.min(100, Math.round((xhr.loaded / xhr.total) * 100)));
      }
    },
    (err) => {
      console.error('Failed to load dragon.glb:', err);
      if (onError) onError('Không tải được mô hình 3D (xem Console)');
    }
  );

  // ---------------------------------------------------------------------------
  // 4. Whole-Page Scroll Flight Choreography
  // ---------------------------------------------------------------------------
  let scrollGoal = 0;
  let scrollCurrent = 0;

  function sampleKeyframes(s, keys) {
    if (s <= keys[0].s) return keys[0];
    if (s >= keys[keys.length - 1].s) return keys[keys.length - 1];
    for (let i = 0; i < keys.length - 1; i++) {
      const a = keys[i];
      const b = keys[i + 1];
      if (s >= a.s && s <= b.s) {
        const raw = (s - a.s) / Math.max(b.s - a.s, 0.0001);
        const t = raw * raw * (3 - 2 * raw);
        return {
          x: a.x + (b.x - a.x) * t,
          y: a.y + (b.y - a.y) * t,
          scale: a.scale + (b.scale - a.scale) * t,
          rotY: a.rotY + (b.rotY - a.rotY) * t,
          rotX: a.rotX + (b.rotX - a.rotX) * t,
        };
      }
    }
    return keys[0];
  }

  // Keep the dragon angled front-three-quarter toward the viewer so its face is always clearly visible
  const desktopKeys = [
    { s: 0.00, x: 2.55,  y: 0.45, scale: 0.94, rotY: 0.18,  rotX: 0.08 },
    { s: 0.24, x: 2.05,  y: 0.20, scale: 0.88, rotY: 0.10,  rotX: 0.08 },
    { s: 0.50, x: -1.95, y: 0.10, scale: 0.88, rotY: -0.14, rotX: 0.06 },
    { s: 0.76, x: 1.95,  y: 0.15, scale: 0.88, rotY: 0.14,  rotX: 0.07 },
    { s: 1.00, x: 1.75,  y: 0.10, scale: 0.92, rotY: 0.20,  rotX: 0.08 },
  ];

  const mobileKeys = [
    { s: 0.00, x: 0.0, y: 1.25, scale: 0.60, rotY: 0.12,  rotX: 0.08 },
    { s: 0.50, x: 0.2, y: 1.05, scale: 0.56, rotY: -0.08, rotX: 0.06 },
    { s: 1.00, x: 0.0, y: 0.95, scale: 0.60, rotY: 0.10,  rotX: 0.07 },
  ];

  // ---------------------------------------------------------------------------
  // 5. Interactive 360° Drag-to-Orbit + Pointer Parallax
  // ---------------------------------------------------------------------------
  let dragRotY = 0;
  let dragRotX = 0;
  let pointerX = 0;
  let pointerY = 0;
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;
  let pulseEnergy = 0;

  const dom = renderer.domElement;
  dom.style.touchAction = 'pan-y';
  dom.setAttribute('role', 'img');
  dom.setAttribute('aria-label', 'Nhân vật 3D Ngũ Trảo Kim Long bay lượn');

  window.addEventListener('dragon:pulse', () => {
    pulseEnergy = 1.0;
  });

  window.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button, input, textarea, [role="tab"]')) return;
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  });

  window.addEventListener('pointermove', (e) => {
    const w = Math.max(window.innerWidth, 1);
    const h = Math.max(window.innerHeight, 1);
    pointerX = (e.clientX / w - 0.5) * 2;
    pointerY = (e.clientY / h - 0.5) * 2;

    if (isDragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      dragRotY += dx * 0.0085;
      dragRotX = Math.max(-0.65, Math.min(0.65, dragRotX + dy * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
    }
  });

  const endDrag = () => {
    isDragging = false;
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  dom.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    if (onContextLost) onContextLost();
  });

  let isMobile = window.innerWidth < 960;
  const ro = new ResizeObserver(() => {
    const w = container.clientWidth;
    const h = Math.max(container.clientHeight, 1);
    isMobile = window.innerWidth < 960;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
  ro.observe(container);

  // ---------------------------------------------------------------------------
  // 6. Main Render & Skeletal Animation Loop
  // ---------------------------------------------------------------------------
  let rafId = 0;
  let elapsed = 0;
  let lastTime = performance.now();
  let smoothDt = 1 / 60;
  let isVisible = true;
  let currentRotY = 0;
  let currentRotX = 0;
  let currentRotZ = 0;
  let prevX = 2.65;

  const io = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.02 }
  );
  io.observe(container);

  function animate(now) {
    rafId = requestAnimationFrame(animate);
    if (!isVisible || document.hidden) {
      lastTime = now;
      return;
    }

    const rawDt = Math.min((now - lastTime) / 1000, 0.04);
    lastTime = now;
    smoothDt += (rawDt - smoothDt) * 0.25;
    const dt = smoothDt;

    const ease = reducedMotion ? 1 : 1 - Math.exp(-dt * 4.8);
    scrollCurrent += (scrollGoal - scrollCurrent) * ease;
    const pose = sampleKeyframes(scrollCurrent, isMobile ? mobileKeys : desktopKeys);

    if (!reducedMotion) {
      elapsed += dt;
      if (mixer && currentAction) {
        mixer.update(dt);

        // During portal emergence, streamline the body into a sleek straight swimming dragon
        // so it glides cleanly HEAD -> NECK -> BODY -> TAIL out of the avatar (not curled sideways)
        if (summonActive) {
          const rawT = Math.min(1, summonElapsed / SUMMON_DURATION);
          // Full sleek straight body while exiting portal (0..0.68), then smoothly release into full flight clips (0.68..1.0)
          const releaseT = Math.max(0, Math.min(1, (rawT - 0.68) / 0.32));
          const straightMix = 1 - releaseT * releaseT * (3 - 2 * releaseT);
          if (straightMix > 0.005) {
            restRotations.forEach((restQ, bone) => {
              bone.quaternion.slerp(restQ, straightMix * 0.92);
            });
            // Subtle fluid swimming undulation down the spine & tail as it glides straight out
            for (let i = 0; i < waveBones.length; i++) {
              const phase = elapsed * 4.2 - i * 0.38;
              waveBones[i].rotation.y += Math.sin(phase) * 0.055 * straightMix;
              waveBones[i].rotation.x += Math.cos(phase * 0.8) * 0.03 * straightMix;
            }
          }
        }

        if (dragonModel && dragonPivot && trackedBones.length > 0) {
          dragonPivot.updateMatrixWorld(true);
          avgBonePos.set(0, 0, 0);
          for (let i = 0; i < trackedBones.length; i++) {
            trackedBones[i].getWorldPosition(tempBonePos);
            dragonPivot.worldToLocal(tempBonePos);
            avgBonePos.add(tempBonePos);
          }
          avgBonePos.divideScalar(trackedBones.length);
          const lockEase = 1 - Math.exp(-dt * 12);
          dragonModel.position.x -= avgBonePos.x * lockEase;
          dragonModel.position.y -= avgBonePos.y * lockEase;
          dragonModel.position.z -= avgBonePos.z * lockEase;
        }

        const dur = currentAction.getClip().duration;
        const remainingRealSec = (dur - currentAction.time) / Math.max(PLAY_SPEED, 0.01);
        if (!transitionQueued && remainingRealSec <= CROSSFADE_SEC) {
          transitionQueued = true;
          playSequenceAt(seqPos + 1);
        }
      }

      const posAttr = pGeo.attributes.position;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        let y = posAttr.getY(i) + dt * 0.22;
        if (y > 4.2) y = -4.2;
        const x = posAttr.getX(i) + Math.sin(elapsed * 0.75 + pSeeds[i]) * dt * 0.06;
        posAttr.setXY(i, x, y);
      }
      posAttr.needsUpdate = true;
    }

    // Subtle, self-propelled cruising inside the right-side zone (no heavy vertical bobbing)
    const topZoneWeight = isMobile ? 0 : Math.max(0, Math.min(1, 1 - scrollCurrent * 5.5));
    const ampX = 0.14 + 0.36 * topZoneWeight;
    const ampY = 0.06 + 0.14 * topZoneWeight;
    const ampZ = 0.26 * topZoneWeight;

    const hoverX = reducedMotion ? 0 : Math.sin(elapsed * 0.32) * ampX;
    const hoverY = reducedMotion ? 0 : Math.sin(elapsed * 0.52) * ampY;
    const hoverZ = reducedMotion ? 0 : Math.cos(elapsed * 0.32) * ampZ;
    const autoSwayY = reducedMotion ? 0 : Math.cos(elapsed * 0.32) * (0.05 + 0.05 * topZoneWeight);

    const targetX = pose.x + hoverX;
    const velocityX = (targetX - prevX) / Math.max(dt, 0.008);
    prevX = targetX;

    // Gentle steering roll aligned with horizontal cruising velocity
    const desiredRotZ = reducedMotion ? 0 : Math.max(-0.12, Math.min(0.12, -velocityX * 0.032));
    const desiredRotY = pose.rotY + dragRotY + pointerX * 0.12 + autoSwayY;
    const desiredRotX = pose.rotX + dragRotX + pointerY * 0.07;
    const rotEase = reducedMotion ? 1 : 1 - Math.exp(-dt * 5.5);
    currentRotY += (desiredRotY - currentRotY) * rotEase;
    currentRotX += (desiredRotX - currentRotX) * rotEase;
    currentRotZ += (desiredRotZ - currentRotZ) * rotEase;

    root.position.set(targetX, pose.y + hoverY, hoverZ);
    root.scale.setScalar(pose.scale);
    root.rotation.set(currentRotX, currentRotY, currentRotZ);

    // Straight, steady head-to-tail glide out of the avatar portal over 4.2s
    if (summonActive) {
      summonElapsed += dt;
      const rawT = Math.min(1, summonElapsed / SUMMON_DURATION);
      // Gentle ease-out without jumpy arc so it glides straight forward
      const easeT = 1 - Math.pow(1 - rawT, 2.2);

      // Start cleanly behind the left edge of the avatar portal so ONLY the head exits first
      const startX = summonOrigin.x - 3.05;
      const sx = startX + (targetX - startX) * easeT;
      const sy = summonOrigin.y + (pose.y + hoverY - summonOrigin.y) * easeT;
      const sz = hoverZ * easeT;

      const sScale = pose.scale * (0.78 + 0.22 * easeT);

      // +0.54 PI faces the straight bind-pose HEAD cleanly toward +X (right) out of the avatar
      const emergeYaw = Math.PI * 0.54;
      const turnPhase = Math.max(0, Math.min(1, (rawT - 0.68) / 0.32));
      const turnEase = turnPhase * turnPhase * (3 - 2 * turnPhase);
      const sYaw = emergeYaw + (currentRotY - emergeYaw) * turnEase;

      root.position.set(sx, sy, sz);
      root.scale.setScalar(sScale);
      root.rotation.set(currentRotX * turnEase, sYaw, currentRotZ * turnEase);

      if (rawT >= 1) {
        summonActive = false;
        setPortalClipping(false);
      }
    }

    if (pulseEnergy > 0.005) {
      pulseEnergy *= Math.exp(-dt * 4.5);
    } else {
      pulseEnergy = 0;
    }
    keyLight.intensity = 3.0 + pulseEnergy * 2.4;
    underLight.intensity = 5.0 + pulseEnergy * 4.5;
    keyLight.position.set(pose.x + 3 + pointerX * 2.5, 6 - pointerY * 2.0, 7);

    renderer.render(scene, camera);
  }

  rafId = requestAnimationFrame(animate);

  return {
    setScrollProgress(p) {
      scrollGoal = Math.max(0, Math.min(1, p));
    },
    resetView() {
      dragRotY = 0;
      dragRotX = 0;
    },
    dispose() {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      dracoLoader.dispose();
      renderer.dispose();
      envRT.dispose();
      pGeo.dispose();
      pMat.dispose();
      spriteTex.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    },
  };
}
