import React, { useEffect } from "react";
import { ButtonList } from "./ButtonList";
import { VideoContainer } from "./VideoContainer";
import { YOUTUBE_VIDEO_API } from "../utils/constant";

export const MainContainer = () => {
  
  return (
    <div className="">
      <ButtonList />
      <VideoContainer />
    </div>
  );
};
