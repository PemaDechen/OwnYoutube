import React from "react";

export const Button = ({ name }) => {
  return (
    <div>
      <button className=" m-2 px-5 py-2 bg-gray-200 rounded-2xl">{name}</button>
    </div>
  );
};
