import React from "react";
import { Composition } from "remotion";
import { Reels, DURATION } from "./Reels";

export const Root: React.FC = () => (
  <Composition id="Reels" component={Reels} durationInFrames={DURATION} fps={30} width={1080} height={1920} />
);
