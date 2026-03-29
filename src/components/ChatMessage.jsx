import React from "react";

export const ChatMessage = ({ name, message }) => {
  return (
    <div className="flex items-center shadow-sm  p-3">
      <img
        className="h-10 pr-2"
        src="https://cdn-icons-png.flaticon.com/512/709/709699.png"
        alt="user-icon"
      />
      <span className="font-bold px-1 text-md">@{name}</span>
      <span className="text-sm">{message}</span>
    </div>
  );
};
