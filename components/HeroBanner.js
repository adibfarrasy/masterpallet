import styled from "@emotion/styled";
import { theme } from "../src/theme";
import { copy } from "../src/data";
import { Button, GhostButton } from "./Bits";

const YOUTUBE_ID = "5VcE7j7j8Gk";

const Stage = styled.section`
  display: flex;
  min-height: calc(100vh - 3.75rem);
  @media (max-width: 767px) {
    flex-direction: column;
  }
`;

const Left = styled.div`
  flex: 0 0 50%;
  background-color: ${theme.colors.charcoal};
  background-image: url('/line-01.svg');
  background-size: 36px 36px;
  background-repeat: repeat;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 6.5rem 5vw 4.5rem;
  @media (max-width: 767px) {
    flex: none;
    padding: 3.5rem 5vw 2.5rem;
    min-height: 70vw;
  }
`;

const Content = styled.div`
  max-width: 36rem;
`;

const Headline = styled.h1`
  font-size: clamp(2.5rem, 4vw, 3.5rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.04em;
  color: #fff;
  margin-bottom: 2rem;
`;

const Body = styled.p`
  font-size: 1.125rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.72);
  max-width: 28rem;
  margin-bottom: 2.75rem;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.875rem;
  margin-top: 4rem;
  @media (max-width: 767px) {
    margin-top: 2.5rem;
  }
`;

const GoogleBubble = styled.div`
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: #fff;
  display: grid;
  place-items: center;
  flex-shrink: 0;
`;

const RatingText = styled.p`
  font-size: 0.6875rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.11em;
  color: rgba(255, 255, 255, 0.6);
  strong {
    color: ${theme.colors.yellow};
  }
`;

const Right = styled.div`
  flex: 0 0 50%;
  background: #000;
  display: flex;
  flex-direction: column;
  justify-content: center;
  @media (max-width: 767px) {
    flex: none;
    width: 100%;
    justify-content: flex-start;
  }
`;

const VideoWrap = styled.div`
  position: relative;
  width: 100%;
`;

const VideoFrame = styled.iframe`
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  border: 0;
  pointer-events: none;
`;

/* Transparent overlay prevents YouTube hover UI from appearing */
const VideoOverlay = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
`;

export default function HeroBanner() {
  const src = [
    `https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}`,
    "?autoplay=1",
    "&mute=1",
    "&loop=1",
    `&playlist=${YOUTUBE_ID}`,
    "&controls=0",
    "&showinfo=0",
    "&rel=0",
    "&modestbranding=1",
    "&playsinline=1",
    "&disablekb=1",
    "&iv_load_policy=3",
  ].join("");

  return (
    <Stage>
      <Left>
        <Content>
          <Headline>{copy.heroHeading}</Headline>
          <Body>{copy.aboutBody}</Body>
          <Actions>
            <Button href="/produk">{copy.seeAllProducts}</Button>
            <GhostButton href="/kontak">{copy.contactUs}</GhostButton>
          </Actions>
        </Content>
      </Left>

      <Right>
        <VideoWrap>
          <VideoFrame
            src={src}
            title="Master Pallet — Company Profile"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
          <VideoOverlay aria-hidden="true" />
        </VideoWrap>
      </Right>
    </Stage>
  );
}
