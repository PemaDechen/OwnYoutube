import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { closeMenu } from "../utils/appSlice";
import { useSearchParams } from "react-router-dom";
import { CommentContainer } from "./CommentContainer";
import { LiveChat } from "./LiveChat";

export const WatchPage = () => {
  const [params] = useSearchParams();
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(closeMenu());
  }, []);
  return (
    <div>
      <div className="flex w-full">
        <div className="w-3/4 overflow-hidden ">
          <iframe
            width="100%" // ← just change width to 100%
            height="600"
            src={`https://www.youtube.com/embed/${params.get("v")}?si=${params.get("v")}`}
            title="YouTube video player"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <div className="w-1/4">
          <LiveChat />
        </div>
      </div>
      <CommentContainer />
    </div>
  );
};

// Close menu and ensure to learn what the error is
// Qualitative time with Pala I love you pala...❤️.❤️.❤️.❤️.❤️.❤️.❤️.❤️.❤️.❤️
