import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../lib/format';

function drawReceipt(title, rows, total) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 720;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fffdf8';
  ctx.fillRect(0, 0, 512, 720);
  ctx.fillStyle = '#171614';
  ctx.font = '700 42px Manrope, sans-serif';
  ctx.fillText(title, 36, 70);
  ctx.font = '500 28px Manrope, sans-serif';
  ctx.fillStyle = '#6d665c';
  ctx.fillText('Shared bill', 36, 112);
  ctx.strokeStyle = 'rgba(23,22,20,0.15)';
  ctx.beginPath();
  ctx.moveTo(36, 140);
  ctx.lineTo(476, 140);
  ctx.stroke();
  ctx.fillStyle = '#171614';
  ctx.font = '600 30px Manrope, sans-serif';
  rows.forEach((row, index) => {
    const y = 190 + index * 52;
    ctx.fillText(row[0], 36, y);
    ctx.textAlign = 'right';
    ctx.fillText(row[1], 476, y);
    ctx.textAlign = 'left';
  });
  ctx.font = '800 36px Manrope, sans-serif';
  ctx.fillText('Total', 36, 640);
  ctx.textAlign = 'right';
  ctx.fillText(total, 476, 640);
  return canvas;
}

function drawCoin() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(90, 80, 16, 128, 128, 124);
  gradient.addColorStop(0, '#f8e7b0');
  gradient.addColorStop(0.5, '#d4a84b');
  gradient.addColorStop(1, '#8a611c');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(128, 128, 124, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,236,180,0.8)';
  ctx.lineWidth = 12;
  ctx.stroke();
  ctx.fillStyle = '#5c3d10';
  ctx.font = '700 110px Fraunces, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('₹', 128, 138);
  return canvas;
}

function drawCard() {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 400;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 640, 400);
  gradient.addColorStop(0, '#1af07a');
  gradient.addColorStop(1, '#0b8f46');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 640, 400);
  ctx.fillStyle = 'rgba(23,22,20,0.82)';
  ctx.fillRect(48, 150, 78, 58);
  ctx.fillStyle = '#171614';
  ctx.font = '800 42px Manrope, sans-serif';
  ctx.fillText('SPLITKARE', 48, 80);
  ctx.font = '700 28px Manrope, sans-serif';
  ctx.fillText('UPI  ·  settled', 48, 340);
  return canvas;
}

function drawScreen(progress) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f7f3ea';
  ctx.fillRect(0, 0, 512, 1024);
  ctx.fillStyle = '#171614';
  ctx.font = '800 22px Manrope, sans-serif';
  ctx.fillStyle = '#6d665c';
  ctx.fillText('GOA TRIP', 40, 90);
  ctx.fillStyle = '#171614';
  ctx.font = '600 52px Fraunces, serif';
  ctx.fillText(progress < 0.45 ? 'Bills incoming' : 'Split, quietly', 40, 156);

  const items = [
    ['Villa, 3 nights', '₹18,600'],
    ['Beach shack dinner', '₹4,280'],
    ['Scooters', '₹2,400'],
  ];
  items.forEach((item, index) => {
    const appear = Math.min(1, Math.max(0, (progress - index * 0.12) / 0.25));
    ctx.globalAlpha = 0.25 + appear * 0.75;
    ctx.font = '600 28px Manrope, sans-serif';
    ctx.fillStyle = '#171614';
    ctx.fillText(item[0], 40, 230 + index * 58);
    ctx.textAlign = 'right';
    ctx.fillText(item[1], 472, 230 + index * 58);
    ctx.textAlign = 'left';
  });
  ctx.globalAlpha = 1;

  const people = [
    ['Aisha', 'gets ₹6,320', '#0d7a3d'],
    ['Rohan', 'owes ₹2,140', '#c2410c'],
    ['Meera', 'owes ₹2,140', '#c2410c'],
    ['Dev', 'owes ₹2,040', '#c2410c'],
  ];
  people.forEach((person, index) => {
    const appear = Math.min(1, Math.max(0, (progress - 0.42 - index * 0.08) / 0.2));
    const y = 470 + index * 100;
    ctx.globalAlpha = appear;
    ctx.fillStyle = '#efe8da';
    roundRect(ctx, 32, y, 448, 84, 22);
    ctx.fill();
    ctx.fillStyle = '#171614';
    ctx.font = '700 30px Manrope, sans-serif';
    ctx.fillText(person[0], 56, y + 52);
    ctx.fillStyle = person[2];
    ctx.textAlign = 'right';
    ctx.fillText(person[1], 456, y + 52);
    ctx.textAlign = 'left';
  });
  ctx.globalAlpha = 1;
  return canvas;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export default function HeroStage() {
  const canvasRef = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion()) return undefined;
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl') || probe.getContext('experimental-webgl');
    if (!gl) return undefined;

    let disposed = false;
    let started = false;
    let frame = 0;
    let renderer;
    let trigger;
    const progress = { value: 0 };
    const pointer = { x: 0, y: 0 };
    const cleanupFns = [];

    async function boot() {
      const THREE = await import('three');
      const { RoundedBoxGeometry } = await import('three/examples/jsm/geometries/RoundedBoxGeometry.js');
      if (disposed || !canvas) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
      camera.position.set(0, 0.1, 6.4);

      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.NoToneMapping;

      scene.add(new THREE.HemisphereLight(0xfff6e8, 0xb7c4b0, 1.15));
      const key = new THREE.DirectionalLight(0xffffff, 1.35);
      key.position.set(2.4, 3.2, 4);
      scene.add(key);
      const fill = new THREE.DirectionalLight(0x1af07a, 0.28);
      fill.position.set(-3, -1, 2);
      scene.add(fill);

      const phone = new THREE.Group();
      const body = new THREE.Mesh(
        new RoundedBoxGeometry(1.18, 2.42, 0.12, 6, 0.12),
        new THREE.MeshPhysicalMaterial({ color: 0x1a1917, metalness: 0.55, roughness: 0.28, clearcoat: 0.4 }),
      );
      phone.add(body);

      const screenCanvas = drawScreen(0);
      const screenTex = new THREE.CanvasTexture(screenCanvas);
      screenTex.colorSpace = THREE.SRGBColorSpace;
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(1.04, 2.22),
        new THREE.MeshBasicMaterial({ map: screenTex }),
      );
      screen.position.z = 0.066;
      phone.add(screen);

      const island = new THREE.Mesh(
        new RoundedBoxGeometry(0.34, 0.08, 0.02, 3, 0.03),
        new THREE.MeshBasicMaterial({ color: 0x090909 }),
      );
      island.position.set(0, 1.02, 0.07);
      phone.add(island);
      phone.rotation.set(0.08, -0.38, 0.02);
      phone.scale.setScalar(1.12);
      scene.add(phone);

      const floaters = [];
      const addFloater = (mesh, home, spin) => {
        mesh.position.copy(home);
        scene.add(mesh);
        floaters.push({ mesh, home: home.clone(), spin, target: new THREE.Vector3(0, 0.05, 0.35) });
      };

      const receiptTex = new THREE.CanvasTexture(
        drawReceipt('Beach shack', [['Prawns', '₹980'], ['Thali x2', '₹640'], ['Lime soda', '₹220'], ['Tip', '₹200']], '₹4,280'),
      );
      receiptTex.colorSpace = THREE.SRGBColorSpace;
      addFloater(
        new THREE.Mesh(new THREE.PlaneGeometry(0.78, 1.1), new THREE.MeshBasicMaterial({ map: receiptTex })),
        new THREE.Vector3(-1.55, 0.85, 0.4),
        0.4,
      );

      const receiptTex2 = new THREE.CanvasTexture(
        drawReceipt('Villa stay', [['3 nights', '₹16,800'], ['Deposit', '₹1,800']], '₹18,600'),
      );
      receiptTex2.colorSpace = THREE.SRGBColorSpace;
      addFloater(
        new THREE.Mesh(new THREE.PlaneGeometry(0.72, 1.0), new THREE.MeshBasicMaterial({ map: receiptTex2 })),
        new THREE.Vector3(1.48, -0.72, 0.55),
        -0.5,
      );

      const coinTex = new THREE.CanvasTexture(drawCoin());
      coinTex.colorSpace = THREE.SRGBColorSpace;
      const coinMat = [
        new THREE.MeshStandardMaterial({ color: 0xc8963a, metalness: 0.85, roughness: 0.28 }),
        new THREE.MeshStandardMaterial({ map: coinTex, metalness: 0.55, roughness: 0.32 }),
        new THREE.MeshStandardMaterial({ map: coinTex, metalness: 0.55, roughness: 0.32 }),
      ];
      const coinA = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.07, 32), coinMat);
      const coinB = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 28), coinMat);
      coinA.rotation.x = Math.PI / 2.4;
      coinB.rotation.x = Math.PI / 2.2;
      addFloater(coinA, new THREE.Vector3(1.35, 1.05, 0.3), 0.8);
      addFloater(coinB, new THREE.Vector3(-1.25, -1.05, 0.5), -0.6);

      const cardTex = new THREE.CanvasTexture(drawCard());
      cardTex.colorSpace = THREE.SRGBColorSpace;
      addFloater(
        new THREE.Mesh(
          new RoundedBoxGeometry(0.92, 0.58, 0.04, 4, 0.05),
          new THREE.MeshBasicMaterial({ map: cardTex }),
        ),
        new THREE.Vector3(-1.42, -0.15, 0.7),
        0.25,
      );

      const resize = () => {
        const parent = canvas.parentElement;
        const width = parent?.clientWidth || 520;
        const height = parent?.clientHeight || 620;
        camera.aspect = width / Math.max(height, 1);
        camera.position.z = camera.aspect < 0.85 ? 7.4 : camera.aspect < 1.15 ? 6.3 : 5.5;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      };
      resize();
      const observer = new ResizeObserver(resize);
      observer.observe(canvas.parentElement);
      cleanupFns.push(() => observer.disconnect());

      const onPointer = (event) => {
        pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener('pointermove', onPointer, { passive: true });
      cleanupFns.push(() => window.removeEventListener('pointermove', onPointer));

      const setupScroll = async () => {
        const gsapModule = await import('gsap');
        const scrollModule = await import('gsap/ScrollTrigger');
        if (disposed) return;
        const gsap = gsapModule.default;
        const ScrollTrigger = scrollModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        const section = canvas.closest('[data-hero]');
        const sticky = section?.querySelector('.hero-sticky');
        const desktop = window.matchMedia('(min-width: 981px)').matches;
        if (section && sticky && desktop) {
          trigger = ScrollTrigger.create({
            trigger: section,
            start: 'top top',
            end: '+=130%',
            pin: sticky,
            scrub: 0.65,
            anticipatePin: 1,
            onUpdate: (self) => {
              progress.value = self.progress;
            },
          });
        } else {
          const start = performance.now();
          const play = () => {
            if (disposed) return;
            const t = Math.min(1, (performance.now() - start) / 2400);
            progress.value = t;
            if (t < 1) requestAnimationFrame(play);
          };
          requestAnimationFrame(play);
        }
      };
      setupScroll();

      let lastScreen = -1;
      const clock = new THREE.Clock();
      const render = () => {
        if (disposed) return;
        frame = requestAnimationFrame(render);
        if (document.hidden) return;
        const t = clock.getElapsedTime();
        const p = progress.value;
        phone.rotation.y += ((-0.38 + pointer.x * 0.18) - phone.rotation.y) * 0.06;
        phone.rotation.x += ((0.08 + pointer.y * 0.08) - phone.rotation.x) * 0.06;
        phone.position.y = Math.sin(t * 0.8) * 0.03;

        floaters.forEach((item, index) => {
          const local = Math.min(1, Math.max(0, (p - index * 0.06) / 0.62));
          const eased = 1 - (1 - local) ** 3;
          const bob = Math.sin(t * 1.1 + index) * 0.06 * (1 - eased);
          item.mesh.position.lerpVectors(item.home, item.target, eased);
          item.mesh.position.y += bob;
          item.mesh.rotation.z = item.spin * (1 - eased) + Math.sin(t + index) * 0.05 * (1 - eased);
          if (item.mesh.geometry.type === 'CylinderGeometry') {
            item.mesh.rotation.y = t * 0.45;
            item.mesh.rotation.x = Math.PI / 2.3;
          } else {
            item.mesh.rotation.y = 0.2 * (1 - eased);
          }
          const scale = 1 - eased * 0.72;
          item.mesh.scale.setScalar(scale);
          item.mesh.visible = eased < 0.98;
        });

        const quantized = Math.round(p * 40) / 40;
        if (quantized !== lastScreen) {
          lastScreen = quantized;
          const next = drawScreen(quantized);
          screenTex.image = next;
          screenTex.needsUpdate = true;
        }

        renderer.render(scene, camera);
      };
      render();
      setLive(true);

      const teardown = () => {
        cancelAnimationFrame(frame);
        trigger?.kill();
        renderer?.dispose();
        scene.traverse((object) => {
          if (object.geometry) object.geometry.dispose();
          if (object.material) {
            const materials = Array.isArray(object.material) ? object.material : [object.material];
            materials.forEach((material) => {
              if (material.map) material.map.dispose();
              material.dispose();
            });
          }
        });
      };

      if (disposed) {
        teardown();
        return;
      }
      cleanupFns.push(teardown);
    }

    const start = () => {
      if (started || disposed) return;
      started = true;
      boot().catch(() => setLive(false));
    };

    const stage = canvas.parentElement;
    stage?.addEventListener('pointerenter', start, { once: true });
    window.addEventListener('scroll', start, { once: true, passive: true });
    window.addEventListener('touchstart', start, { once: true, passive: true });
    cleanupFns.push(() => {
      stage?.removeEventListener('pointerenter', start);
      window.removeEventListener('scroll', start);
      window.removeEventListener('touchstart', start);
    });

    return () => {
      disposed = true;
      cleanupFns.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className={`stage-shell${live ? ' is-live' : ''}`}>
      <div className="css-scene" aria-hidden="true">
        <div className="float-obj receipt float-a">
          <strong>Beach shack</strong>
          Prawns ₹980<br />Thali x2 ₹640<br />Lime soda ₹220<br />Total ₹4,280
        </div>
        <div className="float-obj coin float-b">₹</div>
        <div className="float-obj pay-card float-c">
          <span>SPLITKARE</span>
          <small>UPI · ready</small>
        </div>
        <div className="float-obj receipt float-d">
          <strong>Villa stay</strong>
          3 nights ₹16,800<br />Deposit ₹1,800<br />Total ₹18,600
        </div>
        <div className="float-obj coin float-e">₹</div>
        <div className="css-phone">
          <div className="css-notch" />
          <div className="css-phone-screen mini-app">
            <div className="mini-app-kicker">Goa trip</div>
            <h3>Live balances</h3>
            <div className="mini-row"><span>Aisha paid villa</span><strong className="amount-pos">gets ₹6,320</strong></div>
            <div className="mini-row"><span>Rohan</span><strong className="amount-neg">₹2,140</strong></div>
            <div className="mini-row"><span>Meera</span><strong className="amount-neg">₹2,140</strong></div>
            <div className="mini-row"><span>Dev</span><strong className="amount-neg">₹2,040</strong></div>
          </div>
        </div>
      </div>
      <canvas ref={canvasRef} className="stage-canvas" aria-hidden="true" />
    </div>
  );
}
