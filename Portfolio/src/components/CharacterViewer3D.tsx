import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { Sparkles } from "lucide-react";

interface CharacterViewer3DProps {
  className?: string;
  modelUrl?: string;
  isHovered?: boolean;
}

export function CharacterViewer3D({
  className = "",
  modelUrl = "/character.glb",
  isHovered = false,
}: CharacterViewer3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const actionRef = useRef<THREE.AnimationAction | null>(null);
  const isHoveredRef = useRef(isHovered);
  const isVisible = useRef(true);

  useEffect(() => {
    isHoveredRef.current = isHovered;
    if (actionRef.current) {
      if (isHovered) {
        actionRef.current.paused = false;
        actionRef.current.play();
      } else {
        actionRef.current.paused = true;
        actionRef.current.time = 0;
        if (mixerRef.current) {
          mixerRef.current.update(0);
        }
      }
    }
  }, [isHovered]);

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      32,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0.25, 3.25);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const ambientLight = new THREE.AmbientLight(0xfff6fa, 2.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(-2, 3, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf472b6, 1.6);
    rimLight.position.set(3, 2, -2);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xffe4e6, 1.2);
    fillLight.position.set(2, -1, 3);
    scene.add(fillLight);

    const modelGroup = new THREE.Group();
    const baseRotationY = -0.32;
    modelGroup.rotation.y = baseRotationY;
    scene.add(modelGroup);

    const loader = new GLTFLoader();
    let loadedModel: THREE.Object3D | null = null;

    loader.load(
      modelUrl,
      (gltf) => {
        loadedModel = gltf.scene;

        const box = new THREE.Box3().setFromObject(loadedModel);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());

        loadedModel.position.x = -center.x;
        loadedModel.position.y = -center.y;
        loadedModel.position.z = -center.z;

        const maxDim = Math.max(size.x, size.y, size.z);
        const targetHeight = 3.1;
        const scaleFactor = targetHeight / (maxDim || 1);
        modelGroup.scale.set(scaleFactor, scaleFactor, scaleFactor);
        modelGroup.position.y = -0.22;

        loadedModel.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            if (mesh.material) {
              const mat = mesh.material as THREE.MeshStandardMaterial;
              mat.roughness = Math.min(mat.roughness ?? 0.5, 0.65);
              mat.needsUpdate = true;
            }
          }
        });

        if (gltf.animations && gltf.animations.length > 0) {
          const mixer = new THREE.AnimationMixer(loadedModel);
          mixerRef.current = mixer;
          const clip = gltf.animations[0];
          const action = mixer.clipAction(clip);
          action.setEffectiveTimeScale(1.15);
          action.play();

          if (!isHoveredRef.current) {
            action.paused = true;
            action.time = 0;
            mixer.update(0);
          }

          actionRef.current = action;
        }

        modelGroup.add(loadedModel);
        setLoading(false);
      },
      (xhr) => {
        if (xhr.total > 0) {
          setLoadProgress(Math.round((xhr.loaded / xhr.total) * 100));
        } else {
          setLoadProgress((prev) => Math.min(prev + 15, 90));
        }
      },
      () => {
        setLoading(false);
      }
    );

    const handleResize = () => {
      if (!container || !canvas) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (width === 0 || height === 0) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible.current = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isVisible.current) return;

      const delta = clock.getDelta();

      if (mixerRef.current && isHoveredRef.current) {
        mixerRef.current.update(delta);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      if (mixerRef.current) {
        mixerRef.current.stopAllAction();
      }
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      renderer.dispose();
      scene.clear();
    };
  }, [modelUrl]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full select-none ${className}`}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />

      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/60 backdrop-blur-xs rounded-xs transition-opacity duration-500">
          <div className="relative w-10 h-10 mb-2">
            <div className="absolute inset-0 rounded-full border-2 border-pink-200 border-t-pink-500 animate-spin" />
            <div className="absolute inset-2 rounded-full bg-pink-100/60 flex items-center justify-center text-pink-500">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            </div>
          </div>
          <p className="text-[10px] font-semibold tracking-wider text-pink-600 uppercase">
            Loading...
          </p>
          {loadProgress > 0 && (
            <p className="text-[9px] text-neutral-400 mt-0.5">
              {loadProgress}%
            </p>
          )}
        </div>
      )}
    </div>
  );
}
