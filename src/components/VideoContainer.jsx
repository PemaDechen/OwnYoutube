import React, { useEffect, useState } from "react";
import { VideoCard } from "./VideoCard";
import {
  YOUTUBE_VIDEO_API,
  YOUTUBE_VIDEOS_BY_IDS,
} from "../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { addVideosList } from "../utils/appSlice";

export const VideoContainer = () => {
  const dispatch = useDispatch();
  const videos = useSelector((store) => store?.app?.videoList);

  const getVideosList = async () => {
    const data = await fetch(YOUTUBE_VIDEO_API);
    const json = await data.json();
    const ids = json?.items.map((item) => item?.id).join(",");
    const videoData = await fetch(YOUTUBE_VIDEOS_BY_IDS + "&id=" + ids);
    const videoDataJSON = await videoData.json();
    dispatch(addVideosList(videoDataJSON?.items));
  };
  useEffect(() => {
    getVideosList();
  }, []);

  if (!videos) return <div>Loading...</div>;

  return (
    <div className="flex flex-wrap">
      {videos &&
        videos?.map((data) => <VideoCard info={data} key={data?.id} />)}
    </div>
  );
};
