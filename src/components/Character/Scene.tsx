import { useEffect, useRef } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingProvider";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../Loading";
import { clearCharTimeline } from "../utils/GsapScroll";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef(new THREE.Scene());
  const { setLoading } = useLoading();

  useEffect(() => {
    const containerEl = canvasDiv.current;
    if (!containerEl) return;

    let isDisposed = false;
    let rafId = 0;
    let resizeTimeout: number | undefined;
    let loadedCharacter: THREE.Object3D | null = null;
    let cleanupHover: (() => void) | undefined;

    const rect = containerEl.getBoundingClientRect();
    const width = rect.width || window.innerWidth;
    const height = rect.height || window.innerHeight;
    const aspect = width / height;
    const scene = sceneRef.current;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    containerEl.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(14.5, aspect, 0.1, 1000);
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = 1.1;
    camera.updateProjectionMatrix();

    let headBone: THREE.Object3D | null = null;
    let screenLight: THREE.Object3D | null = null;
    let mixer: THREE.AnimationMixer;

    const clock = new THREE.Clock();
    const light = setLighting(scene);
    const progress = setProgress((value) => {
      if (!isDisposed) setLoading(value);
    });
    const { loadCharacter } = setCharacter(renderer, scene, camera);

    const onWindowResize = () => {
      if (!loadedCharacter || isDisposed) return;
      window.clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(() => {
        if (!isDisposed && loadedCharacter) {
          handleResize(renderer, camera, canvasDiv, loadedCharacter);
        }
      }, 150);
    };

    loadCharacter()
      .then((gltf) => {
        if (!gltf || isDisposed) return;
        const animations = setAnimations(gltf);
        if (hoverDivRef.current) {
          cleanupHover = animations.hover(gltf, hoverDivRef.current);
        }
        mixer = animations.mixer;
        const char = gltf.scene;
        loadedCharacter = char;
        scene.add(char);
        headBone = char.getObjectByName("spine006") || null;
        screenLight = char.getObjectByName("screenlight") || null;
        progress.loaded().then(() => {
          if (isDisposed) return;
          window.setTimeout(() => {
            if (isDisposed) return;
            light.turnOnLights();
            animations.startIntro();
          }, 1200);
        });
        window.addEventListener("resize", onWindowResize);
      })
      .catch(() => {
        if (!isDisposed) {
          progress.clear();
        }
      });

    let mouse = { x: 0, y: 0 };
    let interpolation = { x: 0.1, y: 0.2 };

    const onMouseMove = (event: MouseEvent) => {
      handleMouseMove(event, (x, y) => {
        mouse = { x, y };
      });
    };

    let debounce: number | undefined;
    let touchTarget: HTMLElement | null = null;
    const onTouchMove = (e: TouchEvent) =>
      handleTouchMove(e, (x, y) => {
        mouse = { x, y };
      });
    const onTouchStart = (event: TouchEvent) => {
      touchTarget = event.target as HTMLElement;
      debounce = window.setTimeout(() => {
        touchTarget?.addEventListener("touchmove", onTouchMove, { passive: true });
      }, 200);
    };
    const onTouchEnd = () => {
      touchTarget?.removeEventListener("touchmove", onTouchMove);
      handleTouchEnd((x, y, interpolationX, interpolationY) => {
        mouse = { x, y };
        interpolation = { x: interpolationX, y: interpolationY };
      });
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    const landingDiv = document.getElementById("landingDiv");
    if (landingDiv) {
      landingDiv.addEventListener("touchstart", onTouchStart, { passive: true });
      landingDiv.addEventListener("touchend", onTouchEnd, { passive: true });
    }

    const animate = () => {
      if (isDisposed) return;
      rafId = requestAnimationFrame(animate);
      if (headBone) {
        handleHeadRotation(
          headBone,
          mouse.x,
          mouse.y,
          interpolation.x,
          interpolation.y,
          THREE.MathUtils.lerp
        );
        light.setPointLight(screenLight);
      }
      const delta = Math.min(clock.getDelta(), 0.1);
      if (mixer) {
        mixer.update(delta);
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(debounce);
      window.clearTimeout(resizeTimeout);
      clearCharTimeline();
      cleanupHover?.();
      window.removeEventListener("resize", onWindowResize);
      document.removeEventListener("mousemove", onMouseMove);
      if (touchTarget) {
        touchTarget.removeEventListener("touchmove", onTouchMove);
      }
      if (landingDiv) {
        landingDiv.removeEventListener("touchstart", onTouchStart);
        landingDiv.removeEventListener("touchend", onTouchEnd);
      }
      scene.clear();
      renderer.dispose();
      if (renderer.domElement.parentNode === containerEl) {
        containerEl.removeChild(renderer.domElement);
      }
    };
  }, [setLoading]);

  return (
    <div className="character-container">
      <div className="character-model" ref={canvasDiv}>
        <div className="character-rim"></div>
        <div className="character-hover" ref={hoverDivRef}></div>
      </div>
    </div>
  );
};

export default Scene;
