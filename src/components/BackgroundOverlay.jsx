import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const BackgroundOverlay = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();

    const camera = new THREE.OrthographicCamera(
      window.innerWidth / -2, window.innerWidth / 2,
      window.innerHeight / 2, window.innerHeight / -2,
      -1000, 1000
    );
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 1);
    mount.appendChild(renderer.domElement);

    let width = window.innerWidth;
    let height = window.innerHeight;

    // =========================
    // ✨ LUMINOUS SHADER-LIKE STARS
    // =========================
    const COUNT = 2500;
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);

    const particles = [];

    for (let i = 0; i < COUNT; i++) {
      const x = (Math.random() - 0.5) * (width + 1200);
      const y = (Math.random() - 0.5) * (height + 1200);

      particles.push({
        x,
        y,
        brightness: 0.4 + Math.random() * 0.6,
        blinkOffset: Math.random() * Math.PI * 2,
        blinkSpeed: 0.4 + Math.random() * 0.8,
        depth: Math.random() * 0.5 + 0.5,
        pulse: Math.random() > 0.85,
        travelSpeed: 6 + Math.random() * 12,
        fadeIn: 1,
      });

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;

      colors[i * 3] = 1;
      colors[i * 3 + 1] = 1;
      colors[i * 3 + 2] = 1;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Create a circular glow texture for "luminous" effect
    const createStarTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)');
      gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.3)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);
      return new THREE.CanvasTexture(canvas);
    };

    const getStarSize = () => (window.innerWidth < 1024 ? 3.5 : 5.5);

    const material = new THREE.PointsMaterial({
      size: getStarSize(), 
      map: createStarTexture(),
      vertexColors: true,
      transparent: true,
      opacity: 1.0,
      blending: THREE.AdditiveBlending, // Makes them luminous
      depthWrite: false,
      sizeAttenuation: false,
    });

    const stars = new THREE.Points(geometry, material);
    scene.add(stars);

    // =========================
    // INTERACTION
    // =========================
    let mouse = { x: 0, y: 0 };
    let target = { x: 0, y: 0 };

    const handleMouseMove = (e) => {
      target.x = (e.clientX - width / 2) * 0.025;
      target.y = -(e.clientY - height / 2) * 0.025;
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.left = width / -2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = height / -2;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      material.size = getStarSize();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    // =========================
    // ANIMATION
    // =========================
    let time = 0;
    let lastTime = performance.now();
    let animationFrameId;

    const animate = (now = performance.now()) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      time += dt;

      const mouseLerp = 1 - Math.exp(-2.8 * dt);
      mouse.x += (target.x - mouse.x) * mouseLerp;
      mouse.y += (target.y - mouse.y) * mouseLerp;

      const pos = geometry.attributes.position;
      const col = geometry.attributes.color;
      const boundX = width / 2 + 650;
      const boundY = height / 2 + 650;

      for (let i = 0; i < COUNT; i++) {
        const p = particles[i];

        // Slow, smooth radial drift
        const dx = p.x;
        const dy = p.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;

        const speedFactor = (dist / 950) + 0.35;
        p.x += (dx / dist) * p.travelSpeed * speedFactor * dt;
        p.y += (dy / dist) * p.travelSpeed * speedFactor * dt;

        if (Math.abs(p.x) > boundX || Math.abs(p.y) > boundY) {
          p.x = (Math.random() - 0.5) * (width + 250);
          p.y = (Math.random() - 0.5) * (height + 250);
          p.fadeIn = 0;
        } else if (p.fadeIn < 1) {
          p.fadeIn = Math.min(1, p.fadeIn + dt * 0.65);
        }

        const fx = p.x + mouse.x * p.depth;
        const fy = p.y + mouse.y * p.depth;

        pos.setXYZ(i, fx, fy, 0);

        // Smooth twinkle + edge/spawn fade
        const twinkle = 0.5 + 0.5 * Math.sin(time * p.blinkSpeed + p.blinkOffset);
        const edgeFade = Math.min(
          1,
          (boundX - Math.abs(p.x)) / 180,
          (boundY - Math.abs(p.y)) / 180
        );
        const baseIntensity = p.pulse
          ? p.brightness * (0.3 + twinkle * 0.7)
          : p.brightness * (0.55 + twinkle * 0.45);
        const intensity = Math.max(0, baseIntensity * p.fadeIn * edgeFade);

        col.setXYZ(i, intensity, intensity, intensity);
      }

      pos.needsUpdate = true;
      col.needsUpdate = true;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      mount.removeChild(renderer.domElement);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
};

export default BackgroundOverlay;