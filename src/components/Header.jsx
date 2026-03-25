import React from "react";
import { useDispatch } from "react-redux";
import { toggleMenu } from "../utils/appSlice";

const Header = () => {
  const dispatch = useDispatch();
  const handleToggle = () => {
    dispatch(toggleMenu());
  };
  return (
    <div className="grid grid-flow-col p-5 m-2 shadow-lg   ">
      <div className="flex col-span-1 mx-2">
        <img
          className="h-12 cursor-pointer"
          src="https://www.svgrepo.com/show/524617/hamburger-menu.svg"
          alt="hamburger-icon"
          onClick={handleToggle}
        />
        <a href="#">
          <img
            className="h-12 style-scope ytd-yoodle-renderer"
            src="https://www.gstatic.com/youtube/img/promos/61dff3de316e0523acd4dff7c88645fa866a9a53d07f3d38f6e7ecc5e594e915_258x112.webp"
            alt="youtube-logo"
          />
        </a>
      </div>

      <div className="col-span-10  flex justify-center items-center">
        <input
          className="w-1/2 p-2  border border-b-black rounded-l-full "
          type="text"
          name=""
          id=""
        />
        <button className="border border-b-black px-5 py-2 rounded-r-full  bg-gray-100">
          🔍
        </button>
      </div>

      <div className="col-span-1 flex justify-end">
        <img
          className="h-12"
          src="https://cdn-icons-png.flaticon.com/512/709/709699.png"
          alt="user-icon"
        />
      </div>
    </div>
  );
};

export default Header;
