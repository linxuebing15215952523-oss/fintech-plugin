import { useRef, useEffect } from 'react';
import * as THREE from 'three';

export function FluidBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const frameIdRef = useRef<number>(0);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 30;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create fluid mesh
    const geometry = new THREE.PlaneGeometry(60, 40, 64, 64);
    
    const vertexShader = `
      uniform float uTime;
      uniform vec2 uMouse;
      varying vec2 vUv;
      varying float vElevation;
      
      void main() {
        vUv = uv;
        vec3 pos = position;
        
        float distanceToMouse = distance(uv, uMouse);
        float wave1 = sin(pos.x * 0.3 + uTime * 0.5) * 0.5;
        float wave2 = sin(pos.y * 0.2 + uTime * 0.3) * 0.3;
        float wave3 = sin((pos.x + pos.y) * 0.15 + uTime * 0.4) * 0.4;
        
        float mouseInfluence = smoothstep(0.5, 0.0, distanceToMouse) * 2.0;
        
        pos.z = wave1 + wave2 + wave3 + mouseInfluence;
        vElevation = pos.z;
        
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `;
    
    const fragmentShader = `
      uniform float uTime;
      varying vec2 vUv;
      varying float vElevation;
      
      void main() {
        vec3 color1 = vec3(0.04, 0.08, 0.16); // #0a0e1a
        vec3 color2 = vec3(0.14, 0.40, 0.93); // #2467ec
        vec3 color3 = vec3(0.06, 0.12, 0.24); // deeper blue
        
        float mixFactor = smoothstep(-1.0, 1.0, vElevation);
        vec3 baseColor = mix(color1, color3, vUv.y * 0.5);
        
        float highlight = smoothstep(0.3, 0.8, vElevation) * 0.3;
        vec3 finalColor = mix(baseColor, color2, highlight);
        
        float alpha = 0.6 + highlight * 0.4;
        
        gl_FragColor = vec4(finalColor, alpha);
      }
    `;

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) }
      },
      transparent: true,
      side: THREE.DoubleSide
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Mouse tracking
    let mouseX = 0.5;
    let mouseY = 0.5;
    let targetMouseX = 0.5;
    let targetMouseY = 0.5;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      targetMouseX = (e.clientX - rect.left) / rect.width;
      targetMouseY = 1 - (e.clientY - rect.top) / rect.height;
    };

    container.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Animation loop
    let lastTime = 0;
    const animate = (time: number) => {
      // Limit to 30fps for performance
      if (time - lastTime < 33) {
        frameIdRef.current = requestAnimationFrame(animate);
        return;
      }
      lastTime = time;

      material.uniforms.uTime.value = time * 0.001;
      
      // Smooth mouse following
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;
      material.uniforms.uMouse.value.set(mouseX, mouseY);

      renderer.render(scene, camera);
      frameIdRef.current = requestAnimationFrame(animate);
    };

    frameIdRef.current = requestAnimationFrame(animate);

    // Resize handler
    const handleResize = () => {
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      cancelAnimationFrame(frameIdRef.current);
      container.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
}
