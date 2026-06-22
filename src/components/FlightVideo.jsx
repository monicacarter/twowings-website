import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Full-screen, fixed background video whose playhead is driven by scroll
 * progress — the bird's flight from pre-dawn to the golden horizon plays
 * out as one continuous, scrub-controlled shot.
 *
 * The source is encoded all-intra (every frame a keyframe) so that
 * `currentTime` seeking is frame-accurate and smooth.
 *
 * @param {React.RefObject<HTMLElement>} scrollRef  element whose scroll length
 *        defines the playback timeline (usually the whole page wrapper).
 */
export default function FlightVideo({ scrollRef }) {
  const videoRef = useRef(null)
  const warmRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    const trigger = scrollRef?.current
    if (!video || !trigger) return

    video.pause()

    let duration = 0
    let ready = false
    const ctx = gsap.context(() => {})

    const setup = () => {
      duration = video.duration || 0
      if (!duration || Number.isNaN(duration)) return
      ready = true

      // Proxy we scrub from 0 -> duration; written into the video each frame.
      const playhead = { t: 0 }

      gsap.to(playhead, {
        t: duration,
        ease: 'none',
        scrollTrigger: {
          trigger,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4,
        },
        onUpdate: () => {
          // Guard against seeking past what the browser has buffered.
          if (ready && video.readyState >= 2) {
            video.currentTime = Math.min(playhead.t, duration - 0.02)
          }
        },
      })

      // Warm "golden horizon" grade fades in across the journey.
      gsap.fromTo(
        warmRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.6,
          },
        },
      )

      ScrollTrigger.refresh()
    }

    if (video.readyState >= 1 && video.duration) {
      setup()
    } else {
      video.addEventListener('loadedmetadata', setup, { once: true })
    }

    return () => {
      video.removeEventListener('loadedmetadata', setup)
      ctx.revert()
    }
  }, [scrollRef])

  // Public assets must be base-aware so they resolve under the GitHub Pages
  // subpath as well as at the dev-server root.
  const base = import.meta.env.BASE_URL

  return (
    <div className="flight" aria-hidden="true">
      <video
        ref={videoRef}
        className="flight__video"
        src={`${base}video/flight-scrub.mp4`}
        poster={`${base}video/flight-poster.jpg`}
        muted
        playsInline
        preload="auto"
        tabIndex={-1}
      />
      {/* Cool-to-warm color grade tied to scroll progress */}
      <div ref={warmRef} className="flight__warm" />
      {/* Legibility scrims */}
      <div className="flight__scrim" />
      <div className="flight__vignette" />
    </div>
  )
}
