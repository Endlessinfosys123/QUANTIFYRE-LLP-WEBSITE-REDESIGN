"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Maximize2, Sparkles, Video, CheckCircle } from "lucide-react";

interface DemoVideoSectionProps {
  /**
   * Path to the video file. Default looks in /videos/demo.mp4 or /videos/iris-demo.mp4 or /demo.mp4
   */
  videoSrc?: string;
  posterSrc?: string;
  title?: string;
  subtitle?: string;
}

export function DemoVideoSection({
  videoSrc = "/videos/demo.mp4",
  posterSrc = "/images/iris-demo-thumbnail.png",
  title = "Interactive Engine Demo & Walkthrough",
  subtitle = "Watch QUANTIFYRE IRIS in action — AI geo-fencing, predictive analytics, and real-time walk-in attribution.",
}: DemoVideoSectionProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleStartPlay = () => {
    setIsPlaying(true);
    setHasError(false);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play().catch(() => {
          setHasError(true);
        });
      }
    }, 100);
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => setHasError(true));
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  return (
    <section id="demo-video" className="py-20 bg-stone-900 text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full bg-orange-500/15 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-xs font-bold text-violet-300 mb-4 shadow-sm"
          >
            <Sparkles size={14} className="text-violet-400 animate-pulse" />
            PRODUCT DEMO VIDEO
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-stone-100"
          >
            {title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-stone-400 font-medium leading-relaxed"
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Main Video Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl border border-stone-700/80 bg-stone-950 p-2 sm:p-4 shadow-2xl shadow-violet-950/40 overflow-hidden group"
        >
          {/* Top Bar Header inside video player frame */}
          <div className="flex items-center justify-between px-4 py-2.5 mb-2 border-b border-stone-800 text-xs font-bold text-stone-400">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500/80" />
              <div className="h-3 w-3 rounded-full bg-amber-500/80" />
              <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 font-mono text-[11px] text-stone-400">QUANTIFYRE IRIS Engine Demo</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                <CheckCircle size={10} /> 4K Ultra HD
              </span>
            </div>
          </div>

          {/* Video Container Aspect Ratio 16:9 */}
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-stone-900 flex items-center justify-center">
            {isPlaying ? (
              <div className="relative w-full h-full">
                <video
                  ref={videoRef}
                  src={videoSrc}
                  poster={posterSrc}
                  controls
                  playsInline
                  autoPlay
                  onError={() => setHasError(true)}
                  onEnded={() => setIsPlaying(false)}
                  className="w-full h-full object-cover rounded-2xl"
                >
                  {/* Fallback sources for alternative video names */}
                  <source src="/videos/demo.mp4" type="video/mp4" />
                  <source src="/videos/iris-demo.mp4" type="video/mp4" />
                  <source src="/demo.mp4" type="video/mp4" />
                </video>

                {/* Custom Overlay Controls if error occurs */}
                {hasError && (
                  <div className="absolute inset-0 bg-stone-950/90 backdrop-blur-md p-8 flex flex-col items-center justify-center text-center space-y-4 z-20">
                    <Video size={48} className="text-violet-400 animate-bounce" />
                    <h3 className="text-2xl font-bold text-stone-100">Upload Demo Video File</h3>
                    <p className="text-sm text-stone-400 max-w-md">
                      Please place your video file in the project folder at:
                      <br />
                      <code className="text-emerald-400 bg-stone-900 px-3 py-1.5 rounded-lg border border-stone-800 font-mono text-xs inline-block mt-2">
                        public/videos/demo.mp4
                      </code>
                    </p>
                    <button
                      onClick={handleStartPlay}
                      className="px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-full font-bold text-xs transition-all shadow-lg shadow-violet-600/30"
                    >
                      Retry Play Video 🔄
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Poster Image & Play Button Screen */
              <div className="relative w-full h-full group/poster cursor-pointer" onClick={handleStartPlay}>
                <img
                  src={posterSrc}
                  alt="QUANTIFYRE IRIS Product Demo Video"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover/poster:scale-105"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-stone-950/40 group-hover/poster:opacity-80 transition-opacity duration-300" />

                {/* Center Glowing Play Button */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative flex items-center justify-center"
                  >
                    {/* Concentric pulsing rings */}
                    <div className="absolute -inset-4 rounded-full bg-violet-600/40 animate-ping" />
                    <div className="absolute -inset-8 rounded-full bg-orange-500/20 blur-md" />

                    <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-gradient-to-tr from-violet-600 to-orange-500 p-1 shadow-2xl shadow-violet-600/50 flex items-center justify-center">
                      <div className="h-full w-full rounded-full bg-stone-950/80 backdrop-blur-md flex items-center justify-center pl-1 group-hover/poster:bg-violet-600 transition-colors duration-300">
                        <Play size={36} className="text-white fill-white" />
                      </div>
                    </div>
                  </motion.div>

                  <span className="mt-6 text-sm font-bold text-stone-200 tracking-wider uppercase bg-stone-900/80 border border-stone-700/60 px-5 py-2 rounded-full backdrop-blur-md shadow-lg group-hover/poster:border-violet-400 transition-colors">
                    Click to Watch Demo Video
                  </span>
                </div>

                {/* Bottom Video Info Overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-medium text-stone-300 pointer-events-none">
                  <div className="flex items-center gap-2 bg-stone-900/80 border border-stone-800 px-3 py-1.5 rounded-xl backdrop-blur-md">
                    <Video size={14} className="text-violet-400" />
                    <span>QUANTIFYRE IRIS Engine Walkthrough</span>
                  </div>
                  <div className="bg-stone-900/80 border border-stone-800 px-3 py-1.5 rounded-xl backdrop-blur-md font-mono text-[11px]">
                    02:45 • HD 1080p
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
