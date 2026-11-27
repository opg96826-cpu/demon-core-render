import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { DemonCore, DURATION as DEMON_CORE_DURATION } from "./videos/DemonCore";

export const Root: React.FC = () => (
  <Composition
    id="DemonCore"
    component={DemonCore}
    width={720}
    height={1280}
    fps={30}
    durationInFrames={DEMON_CORE_DURATION}
  />
);
