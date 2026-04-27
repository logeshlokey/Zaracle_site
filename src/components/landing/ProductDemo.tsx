import { useRef, useState, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

export function ProductDemo() {
  const videoRef = useRef(null);
  const sectionRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false); // 🔊 default ON sound

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setPlaying(!playing);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;

    videoRef.current.muted = !muted;
    setMuted(!muted);
  };

  // 🎯 Auto play when in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!videoRef.current) return;

        if (entry.isIntersecting) {
          videoRef.current.muted = false; // try with sound
          videoRef.current
            .play()
            .then(() => {
              setPlaying(true);
              setMuted(false);
            })
            .catch(() => {
              // fallback (browser blocked autoplay with sound)
              videoRef.current.muted = true;
              videoRef.current.play();
              setPlaying(true);
              setMuted(true);
            });
        } else {
          videoRef.current.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.6 } // play when 60% visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="demo" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
            See it in action
          </span>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Watch work flow through{" "}
            <span className="text-gradient-green">Zaracle</span>
          </h2>

          <p className="mt-4 text-lg text-muted-foreground">
            Tasks move automatically across stages, updates roll up in real time,
            and your team stays in sync.
          </p>
        </div>

        {/* Player frame */}
        <div
          className="group relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-border bg-foreground"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          {/* 🎥 VIDEO */}
          <div className="bg-black">
            <video
              ref={videoRef}
              className="w-full h-full max-h-[500px] object-cover"
              src="/videos/Zaracle.mp4"
              playsInline
            />
          </div>

          {/* 🎮 Controls (hover only) */}
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            
            {/* Play/Pause */}
            <button
              onClick={togglePlay}
              className="pointer-events-auto absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 backdrop-blur-md hover:bg-black/70"
            >
              {playing ? (
                <Pause className="h-5 w-5 text-white" />
              ) : (
                <Play className="h-5 w-5 text-white ml-0.5" />
              )}
            </button>

            {/* Volume */}
            <button
              onClick={toggleMute}
              className="pointer-events-auto absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 backdrop-blur-md hover:bg-black/70"
            >
              {muted ? (
                <VolumeX className="h-5 w-5 text-white" />
              ) : (
                <Volume2 className="h-5 w-5 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}