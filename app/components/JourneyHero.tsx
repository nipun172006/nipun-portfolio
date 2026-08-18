"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const clamp = (value: number, minimum = 0, maximum = 1) =>
  Math.min(maximum, Math.max(minimum, value));

const ease = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

const createRod = (radius: number, material: THREE.Material) =>
  new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 1, 10), material);

const placeRod = (rod: THREE.Mesh, start: THREE.Vector3, end: THREE.Vector3) => {
  const direction = end.clone().sub(start);
  rod.position.copy(start).add(end).multiplyScalar(0.5);
  rod.scale.set(1, direction.length(), 1);
  rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
};

type ArmRig = {
  upper: THREE.Mesh;
  lower: THREE.Mesh;
  hand: THREE.Mesh;
  shoulder: THREE.Vector3;
};

type PersonRig = {
  group: THREE.Group;
  arms: [ArmRig, ArmRig];
  torso: THREE.Group;
};

const createPerson = (helper = false): PersonRig => {
  const group = new THREE.Group();
  const ink = new THREE.MeshStandardMaterial({ color: 0x080a09, roughness: 0.78, metalness: 0.08 });
  const cloth = new THREE.MeshStandardMaterial({ color: helper ? 0x777a73 : 0x18302a, roughness: 0.86 });
  const skin = new THREE.MeshStandardMaterial({ color: 0x6c4939, roughness: 0.86 });

  const torso = new THREE.Group();
  torso.add(new THREE.Mesh(new THREE.CapsuleGeometry(0.31, 0.78, 6, 12), cloth));
  torso.position.set(0, 2.18, 0);
  group.add(torso);

  const hips = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.23, 0.34), ink);
  hips.position.set(0, 1.53, 0);
  group.add(hips);

  const leftLeg = createRod(0.095, cloth);
  const rightLeg = createRod(0.095, cloth);
  placeRod(leftLeg, new THREE.Vector3(-0.18, 1.5, 0), new THREE.Vector3(-0.24, 0.43, 0.08));
  placeRod(rightLeg, new THREE.Vector3(0.18, 1.5, 0), new THREE.Vector3(0.28, 0.43, -0.05));
  group.add(leftLeg, rightLeg);

  const leftShoe = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.13, 0.5), ink);
  leftShoe.position.set(-0.24, 0.35, -0.08);
  const rightShoe = leftShoe.clone();
  rightShoe.position.set(0.28, 0.35, -0.18);
  group.add(leftShoe, rightShoe);

  const neck = createRod(0.1, skin);
  placeRod(neck, new THREE.Vector3(0, 2.72, 0), new THREE.Vector3(0, 2.93, 0));
  group.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 12), skin);
  head.position.set(0, 3.11, 0);
  group.add(head);
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.265, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.48),
    ink,
  );
  hair.position.set(0, 3.18, -0.01);
  group.add(hair);

  if (!helper) {
    const shades = new THREE.MeshStandardMaterial({ color: 0x020303, roughness: 0.3, metalness: 0.32 });
    const leftLens = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.085, 0.028), shades);
    leftLens.position.set(-0.082, 3.12, 0.225);
    leftLens.rotation.z = -0.05;
    const rightLens = leftLens.clone();
    rightLens.position.x = 0.082;
    rightLens.rotation.z = 0.05;
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.018, 0.025), shades);
    bridge.position.set(0, 3.12, 0.235);
    group.add(leftLens, rightLens, bridge);

    const jerseyCanvas = document.createElement("canvas");
    jerseyCanvas.width = 128;
    jerseyCanvas.height = 128;
    const jerseyContext = jerseyCanvas.getContext("2d");
    if (jerseyContext) {
      jerseyContext.clearRect(0, 0, 128, 128);
      jerseyContext.fillStyle = "#e9e6de";
      jerseyContext.font = "700 76px Arial";
      jerseyContext.textAlign = "center";
      jerseyContext.fillText("17", 64, 89);
    }
    const jerseyTexture = new THREE.CanvasTexture(jerseyCanvas);
    jerseyTexture.colorSpace = THREE.SRGBColorSpace;
    const jerseyMark = new THREE.Mesh(
      new THREE.PlaneGeometry(0.34, 0.34),
      new THREE.MeshBasicMaterial({ map: jerseyTexture, transparent: true, side: THREE.DoubleSide }),
    );
    jerseyMark.position.set(0, 2.3, 0.31);
    group.add(jerseyMark);
  }

  const shoulders: [THREE.Vector3, THREE.Vector3] = [
    new THREE.Vector3(-0.29, 2.52, 0),
    new THREE.Vector3(0.29, 2.52, 0),
  ];
  const createArm = (shoulder: THREE.Vector3): ArmRig => {
    const upper = createRod(0.075, cloth);
    const lower = createRod(0.064, skin);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), skin);
    group.add(upper, lower, hand);
    return { upper, lower, hand, shoulder };
  };
  const arms: [ArmRig, ArmRig] = [createArm(shoulders[0]), createArm(shoulders[1])];

  group.traverse((object) => {
    if (object instanceof THREE.Mesh) object.castShadow = true;
  });
  return { group, arms, torso };
};

const setArm = (arm: ArmRig, elbow: THREE.Vector3, hand: THREE.Vector3) => {
  placeRod(arm.upper, arm.shoulder, elbow);
  placeRod(arm.lower, elbow, hand);
  arm.hand.position.copy(hand);
};

type CharkhaRig = {
  group: THREE.Group;
  rotor: THREE.Group;
  thread: THREE.Mesh;
};

const createCharkha = (): CharkhaRig => {
  const group = new THREE.Group();
  const rotor = new THREE.Group();
  const ink = new THREE.MeshStandardMaterial({ color: 0xd9d5ca, roughness: 0.72, metalness: 0.14 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x8d633e, roughness: 0.82 });
  const accent = new THREE.MeshStandardMaterial({ color: 0xb15f2c, roughness: 0.7 });

  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.35, 12), ink);
  axle.rotation.z = Math.PI / 2;
  group.add(axle);

  const thread = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.88, 24), accent);
  thread.rotation.z = Math.PI / 2;
  rotor.add(thread);

  for (const x of [-0.49, 0.49]) {
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.085, 24), wood);
    plate.rotation.z = Math.PI / 2;
    plate.position.x = x;
    rotor.add(plate);
    const plateRing = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.022, 7, 30), ink);
    plateRing.rotation.y = Math.PI / 2;
    plateRing.position.x = x + (x < 0 ? -0.047 : 0.047);
    rotor.add(plateRing);
  }

  for (let ridgeIndex = 0; ridgeIndex < 9; ridgeIndex += 1) {
    const ridge = new THREE.Mesh(new THREE.TorusGeometry(0.365, 0.008, 6, 28), ink);
    ridge.rotation.y = Math.PI / 2;
    ridge.position.x = -0.36 + ridgeIndex * 0.09;
    rotor.add(ridge);
  }

  for (const x of [-1.04, 1.04]) {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.36, 12), wood);
    grip.rotation.z = Math.PI / 2;
    grip.position.x = x;
    group.add(grip);
  }

  group.add(rotor);
  return { group, rotor, thread };
};

const createKite = () => {
  const group = new THREE.Group();
  const points = {
    top: new THREE.Vector3(0, 1.55, 0),
    right: new THREE.Vector3(1.16, 0.04, 0),
    bottom: new THREE.Vector3(0, -1.62, 0),
    left: new THREE.Vector3(-1.16, 0.04, 0),
    center: new THREE.Vector3(0, 0.02, 0.04),
  };
  const triangles: Array<[THREE.Vector3, THREE.Vector3, THREE.Vector3, number]> = [
    [points.top, points.right, points.center, 0xcf8047],
    [points.right, points.bottom, points.center, 0x315148],
    [points.bottom, points.left, points.center, 0xe9e6de],
    [points.left, points.top, points.center, 0x121513],
  ];

  triangles.forEach(([a, b, c, color]) => {
    const geometry = new THREE.BufferGeometry().setFromPoints([a, b, c]);
    geometry.setIndex([0, 1, 2]);
    geometry.computeVertexNormals();
    group.add(new THREE.Mesh(
      geometry,
      new THREE.MeshStandardMaterial({ color, roughness: 0.76, side: THREE.DoubleSide }),
    ));
  });

  const frameMaterial = new THREE.MeshStandardMaterial({ color: 0xe0dcd2, roughness: 0.76 });
  const spine = createRod(0.025, frameMaterial);
  placeRod(spine, points.top, points.bottom);
  const bow = createRod(0.022, frameMaterial);
  placeRod(bow, points.left, points.right);
  group.add(spine, bow);

  group.add(new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([
      points.bottom,
      new THREE.Vector3(0.18, -2.18, 0),
      new THREE.Vector3(-0.16, -2.72, 0),
      new THREE.Vector3(0.2, -3.26, 0),
    ]),
    new THREE.LineBasicMaterial({ color: 0xe0dcd2 }),
  ));
  for (const y of [-2.18, -2.72]) {
    const ribbon = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.12, 0.03),
      new THREE.MeshBasicMaterial({ color: y === -2.18 ? 0xcf8047 : 0x315148 }),
    );
    ribbon.position.set(y === -2.18 ? 0.18 : -0.16, y, 0);
    ribbon.rotation.z = y === -2.18 ? 0.35 : -0.35;
    group.add(ribbon);
  }
  group.traverse((object) => {
    if (object instanceof THREE.Mesh) object.castShadow = true;
  });
  return group;
};

export function JourneyHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tensionRef = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<"intro" | "pull" | "land">("intro");

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!section || !stage || !canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0a0c0b, 17, 44);
    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 100);
    camera.position.set(0, 5.05, 14.8);
    scene.add(camera);

    scene.add(new THREE.HemisphereLight(0xe5dfd2, 0x020303, 1.75));
    const keyLight = new THREE.DirectionalLight(0xffd6b5, 4.6);
    keyLight.position.set(11, 17, 10);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -12;
    keyLight.shadow.camera.right = 12;
    keyLight.shadow.camera.top = 16;
    keyLight.shadow.camera.bottom = -4;
    scene.add(keyLight);

    const coolFill = new THREE.DirectionalLight(0x7fa79a, 2.15);
    coolFill.position.set(-10, 8, 8);
    scene.add(coolFill);
    const orangeRim = new THREE.PointLight(0xcf8047, 2.4, 22, 1.5);
    orangeRim.position.set(4, 5, -4);
    scene.add(orangeRim);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 80),
      new THREE.MeshStandardMaterial({ color: 0x090b0a, roughness: 1 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const terrace = new THREE.Mesh(
      new THREE.BoxGeometry(16, 0.25, 8.2),
      new THREE.MeshStandardMaterial({ color: 0x141715, roughness: 0.96 }),
    );
    terrace.position.set(2.4, 0.05, 0.5);
    terrace.receiveShadow = true;
    scene.add(terrace);
    const terraceEdge = new THREE.Mesh(
      new THREE.BoxGeometry(16, 0.52, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x393d38, roughness: 0.88 }),
    );
    terraceEdge.position.set(2.4, 0.27, -3.55);
    scene.add(terraceEdge);

    const main = createPerson(false);
    main.group.position.set(5.05, 0.2, 0.8);
    main.group.rotation.y = -0.24;
    scene.add(main.group);

    const helper = createPerson(true);
    helper.group.position.set(2.35, 0.2, -0.82);
    helper.group.scale.setScalar(0.9);
    helper.group.rotation.y = -0.08;
    scene.add(helper.group);

    const charkha = createCharkha();
    charkha.group.position.set(0, 1.72, 0.44);
    helper.group.add(charkha.group);

    const kite = createKite();
    scene.add(kite);
    const stringGeometry = new THREE.BufferGeometry();
    const string = new THREE.Line(
      stringGeometry,
      new THREE.LineBasicMaterial({ color: 0xd9c9ad, transparent: true, opacity: 0.92 }),
    );
    scene.add(string);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let targetProgress = reduceMotion ? 0.08 : 0;
    let currentProgress = targetProgress;
    let pointerX = 0;
    let pointerY = 0;
    let animationFrame = 0;
    let lastFrame = performance.now();
    let compactScene = window.innerWidth < 700;

    const updateScroll = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
      targetProgress = clamp(-rect.top / scrollable);
      stage.style.setProperty("--kite-progress", targetProgress.toFixed(4));
      const nextPhase = targetProgress < 0.22 ? "intro" : targetProgress < 0.74 ? "pull" : "land";
      setPhase((current) => current === nextPhase ? current : nextPhase);
      if (tensionRef.current) tensionRef.current.textContent = `${Math.round(18 + targetProgress * 64)}%`;
    };

    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      compactScene = width < 700;
      main.group.position.x = compactScene ? 2.65 : 5.05;
      main.group.scale.setScalar(compactScene ? 0.72 : 1);
      helper.group.position.x = compactScene ? 0.62 : 2.35;
      helper.group.scale.setScalar(compactScene ? 0.68 : 0.9);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.25 : 1.65));
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };

    const animate = (time: number) => {
      const delta = Math.min((time - lastFrame) / 1000, 0.05);
      lastFrame = time;
      currentProgress = reduceMotion ? targetProgress : THREE.MathUtils.damp(currentProgress, targetProgress, 5.5, delta);

      const arrival = ease((currentProgress - 0.05) / 0.86);
      const pullCycle = (Math.sin(currentProgress * Math.PI * 9 - 0.7) + 1) / 2;
      const leftHand = new THREE.Vector3(-0.44, 2.05, -0.48).lerp(new THREE.Vector3(-0.24, 1.56, 0.22), pullCycle);
      const rightHand = new THREE.Vector3(0.46, 1.62, 0.16).lerp(new THREE.Vector3(0.5, 2.12, -0.5), pullCycle);
      const leftElbow = main.arms[0].shoulder.clone().lerp(leftHand, 0.52).add(new THREE.Vector3(-0.15, 0.08, 0.05));
      const rightElbow = main.arms[1].shoulder.clone().lerp(rightHand, 0.52).add(new THREE.Vector3(0.15, 0.08, 0.05));
      setArm(main.arms[0], leftElbow, leftHand);
      setArm(main.arms[1], rightElbow, rightHand);
      main.torso.rotation.x = 0.05 + arrival * 0.11;
      main.torso.rotation.z = Math.sin(time * 0.0012) * 0.015;

      const reelAngle = -currentProgress * Math.PI * 18;
      const reelCenter = charkha.group.position;
      const windingPulse = Math.sin(reelAngle) * 0.035;
      const helperHandA = reelCenter.clone().add(new THREE.Vector3(-1.04, windingPulse, 0.04));
      const helperHandB = reelCenter.clone().add(new THREE.Vector3(1.04, -windingPulse, 0.04));
      const helperElbowA = helper.arms[0].shoulder.clone().lerp(helperHandA, 0.5).add(new THREE.Vector3(-0.13, 0.1, 0.08));
      const helperElbowB = helper.arms[1].shoulder.clone().lerp(helperHandB, 0.5).add(new THREE.Vector3(0.13, 0.1, 0.08));
      setArm(helper.arms[0], helperElbowA, helperHandA);
      setArm(helper.arms[1], helperElbowB, helperHandB);
      helper.torso.rotation.z = Math.sin(reelAngle) * 0.018;
      charkha.rotor.rotation.x = reelAngle;
      const woundThreadScale = 1 + currentProgress * 0.5;
      charkha.thread.scale.set(woundThreadScale, 1, woundThreadScale);

      const kiteStart = new THREE.Vector3(compactScene ? 4.85 : 6.6, 10.3, -10.5);
      const kiteEnd = new THREE.Vector3(compactScene ? 1.75 : 2.8, 5.9, 4.5);
      kite.position.copy(kiteStart).lerp(kiteEnd, arrival);
      const windPrimary = Math.sin(time * 0.00135 + arrival * 2.4);
      const windGust = Math.sin(time * 0.0031 + 1.2) * 0.42 + Math.sin(time * 0.00063) * 0.24;
      const windStrength = windPrimary + windGust;
      kite.position.x += windStrength * (compactScene ? 0.22 : 0.34);
      kite.position.y += Math.sin(time * 0.0019 + 0.7) * 0.16 + Math.max(0, windGust) * 0.1;
      const kiteScale = 0.72 + arrival * 1.08;
      kite.scale.setScalar(kiteScale);
      kite.rotation.z = -0.11 + windStrength * (0.105 - arrival * 0.025);
      kite.rotation.y = Math.sin(time * 0.0011) * 0.16 + windGust * 0.055;
      kite.rotation.x = -0.05 + arrival * 0.08 + Math.sin(time * 0.0023) * 0.035;

      const handWorldA = leftHand.clone();
      const handWorldB = rightHand.clone();
      main.group.localToWorld(handWorldA);
      main.group.localToWorld(handWorldB);
      const activeHand = handWorldA.y > handWorldB.y ? handWorldA : handWorldB;
      const guideHand = handWorldA.y > handWorldB.y ? handWorldB : handWorldA;
      const kiteAnchor = kite.position.clone().add(new THREE.Vector3(0, -1.44 * kiteScale, 0));
      const spoolAnchor = charkha.group.position.clone().add(new THREE.Vector3(0, 0.3, 0.16));
      helper.group.localToWorld(spoolAnchor);
      const stringCurve = new THREE.CatmullRomCurve3([
        kiteAnchor,
        kiteAnchor.clone().lerp(activeHand, 0.43).add(new THREE.Vector3(0, -0.18 + arrival * 0.14, 0)),
        activeHand,
        guideHand,
        spoolAnchor,
      ], false, "centripetal", 0.45);
      stringGeometry.setFromPoints(stringCurve.getPoints(90));

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointerX * 0.38, 0.035);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, 5.2 + pointerY * 0.18, 0.035);
      camera.lookAt(compactScene ? 0.55 : 0.8, 4.2, 0.1);
      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(animate);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX / window.innerWidth - 0.5;
      pointerY = 0.5 - event.clientY / window.innerHeight;
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    resize();
    updateScroll();
    animationFrame = window.requestAnimationFrame(animate);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.cancelAnimationFrame(animationFrame);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          object.geometry?.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material?.dispose());
        }
      });
      renderer.dispose();
    };
  }, []);

  return (
    <section className="kite-story" ref={sectionRef} id="top" aria-label="Nipun's kite-inspired engineering portfolio">
      <div className="kite-stage" ref={stageRef}>
        <div className="kite-sun" aria-hidden="true" />
        <div className="kite-word" aria-hidden="true">SYSTEMS</div>
        <canvas className="kite-canvas" ref={canvasRef} aria-hidden="true" />

        <div className="kite-route-bar">
          <nav aria-label="Quick recruiter navigation">
            <a href="#work">Skip story ↓</a>
          </nav>
        </div>

        <article className={`kite-intro${phase !== "intro" ? " is-away" : ""}`}>
          <p className="kite-kicker">Computer Science · Backend · Applied AI</p>
          <h1>Building systems<br />that <em>hold their line.</em></h1>
          <p className="kite-lead">
            Backend, distributed systems and applied AI engineering—with product judgment, clear failure modes and work built beyond the classroom.
          </p>
          <div className="kite-actions">
            <a className="kite-primary" href="#work">View selected work <span aria-hidden="true">↓</span></a>
          </div>
          <dl className="kite-facts">
            <div><dt>Study</dt><dd>B.Sc. CSE · BITS Pilani · 2027</dd></div>
            <div><dt>Experience</dt><dd>Paid Teaching Assistant · 2 roles</dd></div>
            <div><dt>Current</dt><dd>Open to software engineering internships</dd></div>
          </dl>
        </article>

        <article className={`kite-pull-card${phase === "pull" ? " is-visible" : ""}`}>
          <p>01 / The method</p>
          <h2>Read the wind.<br />Control the line.<br /><em>Keep adjusting.</em></h2>
          <span>The same rhythm shapes my engineering: observe constraints, design for failure, test the edges, then improve.</span>
        </article>

        <article className={`kite-land-card${phase === "land" ? " is-visible" : ""}`}>
          <p>Story complete</p>
          <h2>Now see the systems<br />behind the motion.</h2>
          <div>
            <a href="#work">Selected work ↓</a>
            <Link href="/projects">All projects →</Link>
          </div>
        </article>

        <div className="kite-telemetry" aria-hidden="true">
          <span>Line tension</span><strong ref={tensionRef}>18%</strong><i><b /></i><small>Pull / release / adjust</small>
        </div>
        <div className="kite-scroll" aria-hidden="true">Scroll to pull the line <i>↓</i></div>
      </div>
    </section>
  );
}
