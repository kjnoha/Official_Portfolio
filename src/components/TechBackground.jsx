import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function TechBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x050816, 50, 200);

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Limit pixel ratio for performance
    
    // Clear the mount before appending
    if (mountRef.current) {
      mountRef.current.innerHTML = '';
      mountRef.current.appendChild(renderer.domElement);
    }

    // LIGHTS
    scene.add(new THREE.AmbientLight(0xffffff, 0.4));

    const cyanLight = new THREE.PointLight(0x00ffff, 4);
    cyanLight.position.set(20, 20, 20);
    scene.add(cyanLight);

    const pinkLight = new THREE.PointLight(0xff00aa, 3);
    pinkLight.position.set(-20, -20, 20);
    scene.add(pinkLight);

    // Arrays to hold disposables
    const geometries = [];
    const materials = [];

    // PARTICLE FUNCTION
    function createParticles(count, color, size, spread) {
      const geometry = new THREE.BufferGeometry();
      const vertices = [];

      for (let i = 0; i < count; i++) {
        vertices.push(
          (Math.random() - 0.5) * spread,
          (Math.random() - 0.5) * spread,
          (Math.random() - 0.5) * spread
        );
      }

      geometry.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(vertices, 3)
      );

      const material = new THREE.PointsMaterial({
        color,
        size,
        transparent: true,
        opacity: 0.8
      });

      geometries.push(geometry);
      materials.push(material);

      return new THREE.Points(geometry, material);
    }

    // STARS
    const stars = createParticles(3000, 0xffffff, 0.12, 400);
    scene.add(stars);

    // CYAN
    const cyanParticles = createParticles(800, 0x00ffff, 0.15, 120);
    scene.add(cyanParticles);

    // PURPLE
    const purpleParticles = createParticles(700, 0xaa00ff, 0.15, 120);
    scene.add(purpleParticles);

    // BLUE
    const blueParticles = createParticles(700, 0x3366ff, 0.15, 120);
    scene.add(blueParticles);

    // PINK
    const pinkParticles = createParticles(600, 0xff44aa, 0.15, 120);
    scene.add(pinkParticles);

    // GREEN
    const greenParticles = createParticles(500, 0x00ff88, 0.15, 120);
    scene.add(greenParticles);

    // ASTEROIDS
    const asteroids = [];
    for (let i = 0; i < 20; i++) {
      const geometry = new THREE.DodecahedronGeometry(Math.random() * 1.5 + 0.5);
      const material = new THREE.MeshStandardMaterial({
        color: 0x555555,
        roughness: 1
      });
      
      geometries.push(geometry);
      materials.push(material);

      const asteroid = new THREE.Mesh(geometry, material);
      asteroid.position.set(
        (Math.random() - 0.5) * 120,
        (Math.random() - 0.5) * 80,
        -40 - Math.random() * 80
      );

      asteroid.userData = {
        rotX: Math.random() * 0.01,
        rotY: Math.random() * 0.01
      };

      asteroids.push(asteroid);
      scene.add(asteroid);
    }

    // NEBULA
    const nebulaMaterial = new THREE.MeshBasicMaterial({
      color: 0xaa00ff,
      transparent: true,
      opacity: 0.03
    });
    materials.push(nebulaMaterial);

    const nebulaGeo = new THREE.SphereGeometry(40, 32, 32);
    geometries.push(nebulaGeo);

    const nebula1 = new THREE.Mesh(nebulaGeo, nebulaMaterial);
    nebula1.position.set(-50, 20, -100);
    scene.add(nebula1);

    const nebula2 = nebula1.clone();
    nebula2.position.set(50, -20, -90);
    scene.add(nebula2);

    // ===== SATELLITE =====
    const satellite = new THREE.Group();

    const bodyGeo = new THREE.BoxGeometry(1, 1, 2);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xaaaaaa,
      metalness: 0.8,
      roughness: 0.2
    });
    geometries.push(bodyGeo);
    materials.push(bodyMat);

    const body = new THREE.Mesh(bodyGeo, bodyMat);
    satellite.add(body);

    const panelGeo = new THREE.BoxGeometry(3, 0.1, 1);
    const panelMat = new THREE.MeshBasicMaterial({ color: 0x00ffff });
    geometries.push(panelGeo);
    materials.push(panelMat);

    const panel1 = new THREE.Mesh(panelGeo, panelMat);
    panel1.position.x = 2;

    const panel2 = panel1.clone();
    panel2.position.x = -2;

    satellite.add(panel1, panel2);
    satellite.position.set(25, 15, -50);
    scene.add(satellite);

    // ===== SHOOTING STAR =====
    const shootingStarGeo = new THREE.SphereGeometry(0.3, 16, 16);
    const shootingStarMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    geometries.push(shootingStarGeo);
    materials.push(shootingStarMat);

    const shootingStar = new THREE.Mesh(shootingStarGeo, shootingStarMat);
    scene.add(shootingStar);

    let shootingX = -150;
    let shootingY = 80;

    // ===== MOUSE =====
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 5;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 5;
    };
    
    window.addEventListener('mousemove', handleMouseMove);

    // ===== ANIMATION =====
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Camera movement
      camera.position.x += (mouseX - camera.position.x) * 0.03;
      camera.position.y += (-mouseY - camera.position.y) * 0.03;

      // Stars
      stars.rotation.y += 0.0001;

      // Particle layers
      cyanParticles.rotation.y += 0.0005;
      purpleParticles.rotation.y -= 0.0003;
      blueParticles.rotation.x += 0.0004;
      pinkParticles.rotation.y += 0.0006;
      greenParticles.rotation.x -= 0.0004;

      // Nebula drift
      nebula1.rotation.y += 0.0002;
      nebula2.rotation.y -= 0.00015;

      // Satellite rotation
      satellite.rotation.y += 0.003;

      // Asteroids
      asteroids.forEach(a => {
        a.rotation.x += a.userData.rotX;
        a.rotation.y += a.userData.rotY;
      });

      // Shooting star
      shootingX += 0.8;
      shootingY -= 0.4;

      if (shootingX > 150) {
        shootingX = -150;
        shootingY = 80;
      }

      shootingStar.position.set(shootingX, shootingY, -30);

      // Twinkling effect
      stars.material.size = 0.12 + Math.sin(Date.now() * 0.002) * 0.01;

      // Render
      renderer.render(scene, camera);
    };

    animate();

    // ===== RESIZE =====
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      
      // Cleanup Three.js memory
      geometries.forEach(g => g.dispose());
      materials.forEach(m => m.dispose());
      
      renderer.dispose();
      
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -2,
        background: '#050816',
        pointerEvents: 'none',
        transform: 'translateZ(0)',
        willChange: 'transform'
      }}
    />
  );
}
