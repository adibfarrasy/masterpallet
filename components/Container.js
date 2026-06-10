import styled from "@emotion/styled";
import { theme } from "../src/theme";

// content-box centered container — matches the site's 71.25rem / 5vw rhythm
const Container = styled.div`
  box-sizing: content-box;
  max-width: ${theme.maxWidth};
  margin: 0 auto;
  padding: ${theme.pad};
`;

export default Container;
