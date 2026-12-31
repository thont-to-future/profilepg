import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

/**
 * Ngũ Trảo Kim Long — Live Animated 3D Dragon Character Stage (Three.js)
 * Loads the rigged KangJinLong `.glb` character with 7 skeletal animations,
 * applies forged imperial-gold PBR lighting & environment reflections,
 * prevents SkinnedMesh frustum culling, supports animation switching & 360° drag,
 * and glides smoothly across the 3-scene cinematic scroll story.
 */
export function initDragon3D(container, options = {}) {
  if (!container) return null;

  const modelUrl = options.modelUrl || './assets/dragon.glb';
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

  // Cap DPR at 1.35 for heavy 513-bone skinned mesh -> keeps silky 60 FPS on laptops
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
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
  // Sequence requested by user: poses 4, 6, 7 (0-based indices 3, 5, 6)
  const POSE_SEQUENCE = [3, 5, 6];
  const CROSSFADE_SEC = 0.9;
  const PLAY_SPEED = 0.52;

  let mixer = null;
  let clips = [];
  let currentAction = null;
  let seqPos = 0;
  let transitionQueued = false;
  let dragonMaterials = [];
  let goldMode = true;
  let dragonModel = null;
  let dragonPivot = null;
  let trackedBones = [];
  const tempBonePos = new THREE.Vector3();
  const avgBonePos = new THREE.Vector3();
  const smoothOffset = new THREE.Vector3();

  function applyMaterialTheme(isGold) {
    goldMode = isGold;
    dragonMaterials.forEach((entry) => {
      const {
        mat,
        isEye,
        hasAlpha,
        origColor,
        origMap,
        origMetalnessMap,
        origRoughnessMap,
        origMetalness,
        origRoughness,
      } = entry;

      if (isGold) {
        if (isEye) {
          if (mat.color) mat.color.set('#ffdf78');
          if ('emissive' in mat) mat.emissive.set('#ffae19');
          if ('emissiveIntensity' in mat) mat.emissiveIntensity = 1.6;
        } else {
          // Uniform forged 24K gold across head, torso, claws, and tail
          // Keep normalMap for all sculpted scales; keep map only on alpha-cutout fins/whiskers
          mat.map = hasAlpha ? origMap : null;
          mat.metalnessMap = null;
          mat.roughnessMap = null;
          if (mat.color) mat.color.set(hasAlpha ? '#f2c75c' : '#dfa93d');
          if ('metalness' in mat) mat.metalness = hasAlpha ? 0.78 : 0.90;
          if ('roughness' in mat) mat.roughness = hasAlpha ? 0.30 : 0.25;
          if ('envMapIntensity' in mat) mat.envMapIntensity = 1.55;
        }
      } else {
        mat.map = origMap;
        mat.metalnessMap = origMetalnessMap;
        mat.roughnessMap = origRoughnessMap;
        if (mat.color) mat.color.copy(origColor);
        if ('emissive' in mat) mat.emissive.set('#000000');
        if ('emissiveIntensity' in mat) mat.emissiveIntensity = 0;
        if ('metalness' in mat) mat.metalness = origMetalness;
        if ('roughness' in mat) mat.roughness = origRoughness;
        if ('envMapIntensity' in mat) mat.envMapIntensity = 1.3;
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

      // Prevent SkinnedMesh disappearing when bones animate outside bind bounds
      model.traverse((child) => {
        if (child.isMesh) {
          child.frustumCulled = false;
          const mats = Array.isArray(child.material) ? child.material : [child.material];
          mats.forEach((m) => {
            if (!m) return;
            dragonMaterials.push({
              mat: m,
              isEye: /eye/i.test(m.name || child.name || ''),
              hasAlpha: Boolean(m.transparent || m.alphaTest > 0 || m.alphaMap || /qi|fin|hair|mane/i.test(m.name || '')),
              origColor: m.color ? m.color.clone() : new THREE.Color('#ffffff'),
              origMap: m.map || null,
              origMetalnessMap: m.metalnessMap || null,
              origRoughnessMap: m.roughnessMap || null,
              origMetalness: 'metalness' in m ? m.metalness : 0.2,
              origRoughness: 'roughness' in m ? m.roughness : 0.5,
            });
          });
        }
      });

      // Apply Imperial Golden Dragon (Ngũ Trảo Kim Long) metallic finish by default
      applyMaterialTheme(true);

      // Compute clean centered bounding sphere & scale to commanding hero size
      model.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      const sphere = box.getBoundingSphere(new THREE.Sphere());
      const radius = Math.max(sphere.radius, 0.001);
      const scale = 3.1 / radius;

      model.position.sub(center);

      // Collect sample bones from the SkinnedMesh to cancel out boss root-motion drift
      const allBones = [];
      model.traverse((child) => {
        if (child.isBone) allBones.push(child);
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
        // Prime first frame and snap initial bone centroid to (0,0,0)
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

      // Pre-compile shaders before first visible frame to eliminate initial stutter
      renderer.compile(scene, camera);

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
  // 4. Scroll-Driven 3-Scene Flight Choreography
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

  // Whole-page 3D flight choreography for flat scroll layout (kept cleanly inside frame)
  const desktopKeys = [
    { s: 0.00, x: 1.65,  y: 0.05,  scale: 0.92, rotY: -0.35, rotX: 0.05 },
    { s: 0.24, x: 2.05,  y: 0.20,  scale: 0.84, rotY: -0.50, rotX: 0.06 },
    { s: 0.50, x: -1.95, y: 0.10,  scale: 0.86, rotY: 0.48,  rotX: -0.02 },
    { s: 0.76, x: 1.95,  y: 0.15,  scale: 0.86, rotY: -0.45, rotX: 0.04 },
    { s: 1.00, x: 1.65,  y: 0.10,  scale: 0.90, rotY: -0.30, rotX: 0.04 },
  ];

  const mobileKeys = [
    { s: 0.00, x: 0.0, y: 1.25, scale: 0.58, rotY: -0.22, rotX: 0.04 },
    { s: 0.50, x: 0.3, y: 1.05, scale: 0.54, rotY: 0.25,  rotX: -0.02 },
    { s: 1.00, x: 0.0, y: 0.95, scale: 0.58, rotY: -0.18, rotX: 0.03 },
  ];

  // ---------------------------------------------------------------------------
  // 5. Full 360° Drag-to-Orbit + Pointer Parallax
  // ---------------------------------------------------------------------------
  let dragRotY = 0;
  let dragRotX = 0;
  let pointerX = 0;
  let pointerY = 0;
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;

  const dom = renderer.domElement;
  dom.style.touchAction = 'pan-y';
  dom.setAttribute('role', 'img');
  dom.setAttribute('aria-label', 'Nhân vật 3D Ngũ Trảo Kim Long bay lượn');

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

  let pulseEnergy = 0;
  window.addEventListener('dragon:pulse', () => {
    pulseEnergy = 1.0;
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
  let prevX = 1.65;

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
    // Filter frame-time jitter so skeletal playback stays silky smooth
    smoothDt += (rawDt - smoothDt) * 0.25;
    const dt = smoothDt;

    // Weighty, silky exponential scroll glide (4.8 = cinematic inertia)
    const ease = reducedMotion ? 1 : 1 - Math.exp(-dt * 4.8);
    scrollCurrent += (scrollGoal - scrollCurrent) * ease;
    const pose = sampleKeyframes(scrollCurrent, isMobile ? mobileKeys : desktopKeys);

    if (!reducedMotion) {
      elapsed += dt;
      if (mixer && currentAction) {
        mixer.update(dt);

        // Lock dragon's animated bone centroid inside the viewport (cancels boss root-motion lunge)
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

        // Smoothly crossfade into the next pose (4 -> 6 -> 7 -> 4) just before clip ends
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

    const hoverX = reducedMotion ? 0 : Math.sin(elapsed * 0.65) * 0.16;
    const hoverY = reducedMotion ? 0 : Math.sin(elapsed * 1.1) * 0.15;
    const autoSwayY = reducedMotion ? 0 : Math.sin(elapsed * 0.45) * 0.14;

    const targetX = pose.x + hoverX;
    const velocityX = (targetX - prevX) / Math.max(dt, 0.008);
    prevX = targetX;

    // Natural banking roll as the dragon curves left/right across the page
    const desiredRotZ = reducedMotion ? 0 : Math.max(-0.22, Math.min(0.22, -velocityX * 0.045));
    const desiredRotY = pose.rotY + dragRotY + pointerX * 0.16 + autoSwayY;
    const desiredRotX = pose.rotX + dragRotX + pointerY * 0.09;
    const rotEase = reducedMotion ? 1 : 1 - Math.exp(-dt * 5.5);
    currentRotY += (desiredRotY - currentRotY) * rotEase;
    currentRotX += (desiredRotX - currentRotX) * rotEase;
    currentRotZ += (desiredRotZ - currentRotZ) * rotEase;

    root.position.set(targetX, pose.y + hoverY, 0);
    root.scale.setScalar(pose.scale);
    root.rotation.set(currentRotX, currentRotY, currentRotZ);

    // Dynamic golden flare when switching RPG skill tabs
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
    toggleGold() {
      applyMaterialTheme(!goldMode);
      return goldMode;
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
