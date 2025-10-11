import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function FloatingCube() {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const sceneRef = useRef(null);
  const cubeRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a1a);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      50,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(3, 2, 5);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    containerRef.current.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    const pointLight1 = new THREE.PointLight(0x8338ec, 0.5);
    pointLight1.position.set(-5, -5, -5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x00b4d8, 0.8);
    pointLight2.position.set(0, 5, 0);
    scene.add(pointLight2);

    // Main Cube
    const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
    const material = new THREE.MeshStandardMaterial({
      color: 0x00b4d8,
      metalness: 0.7,
      roughness: 0.2,
      emissive: 0x000000,
      emissiveIntensity: 0
    });
    const cube = new THREE.Mesh(geometry, material);
    cube.castShadow = true;
    scene.add(cube);
    cubeRef.current = cube;

    // Particle Field
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 100;
    const positions = new Float32Array(particlesCount * 3);
    
    for (let i = 0; i < particlesCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 10;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMaterial = new THREE.PointsMaterial({
      color: 0x00b4d8,
      size: 0.05,
      transparent: true,
      opacity: 0.6
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // Background Sphere
    const sphereGeometry = new THREE.SphereGeometry(0.5, 32, 32);
    const sphereMaterial = new THREE.MeshStandardMaterial({
      color: 0x3a0ca3,
      transparent: true,
      opacity: 0.3,
      metalness: 0.5,
      roughness: 0.5
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    sphere.position.set(-3, 0, -2);
    scene.add(sphere);

    // Mouse move handler
    const handleMouseMove = (event) => {
      const rect = containerRef.current.getBoundingClientRect();
      mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    // Mouse enter/leave handlers
    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => setIsHovered(false);

    containerRef.current.addEventListener('mousemove', handleMouseMove);
    containerRef.current.addEventListener('mouseenter', handleMouseEnter);
    containerRef.current.addEventListener('mouseleave', handleMouseLeave);

    // Animation
    let animationId;
    const clock = new THREE.Clock();
    
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      const elapsedTime = clock.getElapsedTime();
      
      // Rotate cube
      cube.rotation.x = elapsedTime * 0.3;
      cube.rotation.y = elapsedTime * 0.5;
      
      // Floating animation
      cube.position.y = Math.sin(elapsedTime * 0.8) * 0.3;
      
      // Scale on hover
      const targetScale = isHovered ? 1.2 : 1;
      cube.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
      
      // Change color on hover
      const targetColor = isHovered ? new THREE.Color(0x8338ec) : new THREE.Color(0x00b4d8);
      cube.material.color.lerp(targetColor, 0.1);
      cube.material.emissive.lerp(isHovered ? new THREE.Color(0x8338ec) : new THREE.Color(0x000000), 0.1);
      cube.material.emissiveIntensity = isHovered ? 0.3 : 0;
      
      // Rotate particles
      particles.rotation.y = elapsedTime * 0.05;
      
      // Animate sphere
      sphere.rotation.x = elapsedTime * 0.2;
      sphere.rotation.y = elapsedTime * 0.3;
      
      // Camera follows mouse
      camera.position.x = 3 + mouseRef.current.x * 0.5;
      camera.position.y = 2 + mouseRef.current.y * 0.5;
      camera.lookAt(0, 0, 0);
      
      renderer.render(scene, camera);
    };
    
    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      containerRef.current?.removeEventListener('mousemove', handleMouseMove);
      containerRef.current?.removeEventListener('mouseenter', handleMouseEnter);
      containerRef.current?.removeEventListener('mouseleave', handleMouseLeave);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      sphereGeometry.dispose();
      sphereMaterial.dispose();
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, [isHovered]);

  return (
    <div className="w-full h-[500px] bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 rounded-xl overflow-hidden shadow-2xl relative">
      <div ref={containerRef} className="w-full h-full" />
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center pointer-events-none">
        <p className="text-white/80 text-sm font-light">
          Move your mouse to interact • Hover over the cube
        </p>
      </div>
    </div>
  );
}