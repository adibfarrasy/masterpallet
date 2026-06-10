import { useState, useEffect, useCallback, useRef } from "react";
import styled from "@emotion/styled";
import { theme } from "../src/theme";
import { slides, img } from "../src/data";

const Stage = styled.section`
  position: relative;
  width: 100%;
  background: ${theme.colors.dark};
  overflow: hidden;
  aspect-ratio: 1140 / 640;
  border-radius: ${theme.radius};
  box-shadow: 0 18px 40px -24px rgba(0, 0, 0, 0.45);
`;
const Track = styled.div`
  display: flex;
  height: 100%;
  transition: transform 550ms cubic-bezier(0.86, 0, 0.07, 1);
  transform: translateX(${(p) => p.index * -100}%);
`;
const Slide = styled.div`
  position: relative;
  flex: 0 0 100%;
  height: 100%;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  iframe {
    width: 100%;
    height: 100%;
    border: 0;
  }
`;
const Arrow = styled.button`
  position: absolute;
  top: 50%;
  ${(p) => (p.left ? "left: 1rem;" : "right: 1rem;")}
  transform: translateY(-50%);
  z-index: 3;
  width: 2.75rem;
  height: 2.75rem;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.35);
  color: #fff;
  backdrop-filter: blur(2px);
  transition: background 0.2s ease;
  &:hover {
    background: ${theme.colors.primary};
  }
  @media (max-width: 600px) {
    width: 2.25rem;
    height: 2.25rem;
  }
`;
const Dots = styled.div`
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  display: flex;
  gap: 0.5rem;
`;
const Dot = styled.button`
  width: ${(p) => (p.active ? "1.5rem" : "0.5rem")};
  height: 0.5rem;
  border-radius: 999px;
  background: ${(p) => (p.active ? theme.colors.primary : "rgba(255,255,255,0.6)")};
  transition: all 0.25s ease;
`;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const count = slides.length;
  const timer = useRef(null);

  const go = useCallback((n) => setIndex((n + count) % count), [count]);
  const next = useCallback(() => go(index + 1), [go, index]);

  // ── Autoplay behaviour ──────────────────────────────────────────────
  // TODO(you): decide the carousel's auto-advance UX. Implement startAutoplay().
  // It should advance to the next slide on an interval, BUT must not skip past
  // the YouTube slide while a visitor might be watching it.
  //
  // Things to weigh:
  //   • interval length (original feels ~5s) — too fast is jarring, too slow feels dead
  //   • the current slide: `slides[index].type === "video"` → maybe pause autoplay
  //   • cleanup: return a function that clears the interval (runs on re-render/unmount)
  //
  // Return a cleanup function (or undefined). `next` advances one slide.
  const startAutoplay = useCallback(() => {
    // TODO: your 5-10 lines here
  }, [index, next]);

  useEffect(() => {
    const cleanup = startAutoplay();
    return cleanup;
  }, [startAutoplay]);

  const pause = () => timer.current && clearInterval(timer.current);

  return (
    <Stage onMouseEnter={pause}>
      <Track index={index}>
        {slides.map((s, i) => (
          <Slide key={i}>
            {s.type === "video" ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${s.youtubeId}?rel=0`}
                title={s.alt}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={img(s.src, { w: 1140, h: 640 })} alt={s.alt} loading={i === 0 ? "eager" : "lazy"} />
            )}
          </Slide>
        ))}
      </Track>

      <Arrow left type="button" aria-label="Sebelumnya" onClick={() => go(index - 1)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </Arrow>
      <Arrow type="button" aria-label="Berikutnya" onClick={next}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </Arrow>

      <Dots>
        {slides.map((_, i) => (
          <Dot key={i} active={i === index} onClick={() => go(i)} aria-label={`Slide ${i + 1}`} />
        ))}
      </Dots>
    </Stage>
  );
}
