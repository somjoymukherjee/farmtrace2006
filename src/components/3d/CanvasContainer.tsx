import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';

interface CanvasContainerProps {
  children: React.ReactNode;
  fallbackText?: string;
  className?: string;
}

export const CanvasContainer: React.FC<CanvasContainerProps> = ({
  children,
  fallbackText = '3D Visualizing Environment...',
  className = 'w-full h-full min-h-[350px]'
}) => {
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);
  const [isLowPowerDevice, setIsLowPowerDevice] = useState<boolean>(false);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const isSupported = !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
      setHasWebGL(isSupported);

      // Detect low hardware concurrency (e.g. mobile devices with < 4 logical processors)
      if (typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        setIsLowPowerDevice(true);
      }
    } catch (_e) {
      setHasWebGL(false);
    }
  }, []);

  if (!hasWebGL) {
    return (
      <div className={`${className} bg-farm-card/80 flex flex-col items-center justify-center border border-emerald-900/40 rounded-2xl p-6 text-center`}>
        <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-3 animate-pulse">
          🌾
        </div>
        <p className="text-sm text-slate-300 font-medium">{fallbackText}</p>
        <span className="text-xs text-slate-500 mt-1">WebGL Hardware Acceleration Fallback Active</span>
      </div>
    );
  }

  return (
    <div className={`${className} relative`}>
      <Canvas
        camera={{ position: [0, 5, 12], fov: 45 }}
        gl={{
          antialias: !isLowPowerDevice,
          alpha: true,
          powerPreference: isLowPowerDevice ? 'low-power' : 'high-performance'
        }}
        dpr={isLowPowerDevice ? 1 : [1, 2]}
      >
        <Suspense fallback={null}>
          {children}
        </Suspense>
      </Canvas>
    </div>
  );
};
