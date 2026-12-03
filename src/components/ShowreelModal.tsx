import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, Minimize2, X } from 'lucide-react';
import { asset } from '../utils/asset';

interface ShowreelModalProps {
  open: boolean;
  onClose: () => void;
}

const VIDEO_SRC = asset('/images/Logistics_Studio_Showreel_SFX.mp4');

export function ShowreelModal({ open, onClose }: ShowreelModalProps) {
  const modalBoxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!open) {
      setIsFullscreen(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [open]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = () => {
    const el = modalBoxRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => setIsFullscreen((f) => !f));
    } else {
      document.exitFullscreen?.().catch(() => setIsFullscreen(false));
    }
  };

  const toggleVideoPlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: 'rgba(0, 0, 0, 0.36)',
            backdropFilter: 'blur(2px)',
            WebkitBackdropFilter: 'blur(2px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: isFullscreen ? 0 : '76px clamp(16px, 4vw, 48px) 32px',
          }}
        >
          <motion.div
            ref={modalBoxRef}
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              width: isFullscreen ? '100%' : 'min(68vw, 960px)',
              maxWidth: isFullscreen ? '100%' : '92vw',
              height: isFullscreen ? '100vh' : 'min(78vh, 620px)',
              borderRadius: 0,
              overflow: 'hidden',
              background: '#000000',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Top-right Circular Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video"
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                zIndex: 20,
                width: 42,
                height: 42,
                borderRadius: '50%',
                background: '#ffffff',
                border: '1.5px solid var(--brand-tertiary)',
                color: 'var(--brand-midnight)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.22)',
              }}
            >
              <X size={19} />
            </button>

            {/* Bottom-right Circular Fullscreen Button */}
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              style={{
                position: 'absolute',
                bottom: 16,
                right: 16,
                zIndex: 20,
                width: 42,
                height: 42,
                borderRadius: '50%',
                background: '#ffffff',
                border: '1.5px solid var(--brand-tertiary)',
                color: 'var(--brand-midnight)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.22)',
              }}
            >
              {isFullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
            </button>

            <video
              ref={videoRef}
              src={VIDEO_SRC}
              autoPlay
              loop
              muted
              playsInline
              onClick={toggleVideoPlay}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                cursor: 'pointer',
                background: '#000000',
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
