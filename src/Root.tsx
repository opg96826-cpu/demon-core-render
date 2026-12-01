import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { DemonCore, DURATION as DEMON_CORE_DURATION } from "./videos/DemonCore";
import { NuclearBoyScout, DURATION as NUCLEAR_BOY_SCOUT_DURATION } from "./videos/NuclearBoyScout";
import { ChernobylElephantsFoot, DURATION as CHERNOBYL_DURATION } from "./videos/ChernobylElephantsFoot";
import { LakeNyos, DURATION as LAKE_NYOS_DURATION } from "./videos/LakeNyos";
import { Carrington, DURATION as CARRINGTON_DURATION } from "./videos/Carrington";

export const Root: React.FC = () => (
  <>
    <Composition
      id="DemonCore"
      component={DemonCore}
      width={720}
      height={1280}
      fps={30}
      durationInFrames={DEMON_CORE_DURATION}
    />
    <Composition
      id="NuclearBoyScout"
      component={NuclearBoyScout}
      width={720}
      height={1280}
      fps={30}
      durationInFrames={NUCLEAR_BOY_SCOUT_DURATION}
    />
    <Composition
      id="ChernobylElephantsFoot"
      component={ChernobylElephantsFoot}
      width={720}
      height={1280}
      fps={30}
      durationInFrames={CHERNOBYL_DURATION}
    />
    <Composition
      id="LakeNyos"
      component={LakeNyos}
      width={720}
      height={1280}
      fps={30}
      durationInFrames={LAKE_NYOS_DURATION}
    />
    <Composition
      id="Carrington"
      component={Carrington}
      width={720}
      height={1280}
      fps={30}
      durationInFrames={CARRINGTON_DURATION}
    />
  </>
);