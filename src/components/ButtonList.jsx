import React from "react";
import { Button } from "./Button";
import { YOUTUBE_VIDEO_API } from "../utils/constant";

export const ButtonList = () => {
  const list = [
    { id: 1, name: "All" },
    { id: 2, name: "Music" },
    { id: 3, name: "Thriller" },
    { id: 4, name: "Story" },
    { id: 5, name: "Zen" },
    { id: 6, name: "Drama" },
    { id: 7, name: "Music Video" },
    { id: 8, name: "Tatiana Manios" },
    { id: 9, name: "Taylor Swift" }
  ];
  return (
    <div className="flex   flex-wrap ">
      {list.map((data) => (
        <Button key={data?.id} name={data?.name} />
      ))}
    </div>
  );
};
