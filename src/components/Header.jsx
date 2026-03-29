import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { YOUTUBE_SEARCH_SUGGESTION } from "../utils/constant";
import { cacheResult } from "../utils/searchSlice";

const Header = () => {
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestion, setShowSuggestion] = useState(false);
  const searchCache = useSelector((store) => store?.search);

  const handleToggle = () => {
    dispatch(toggleMenu());
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchCache[searchQuery]) {
        setSuggestions(searchCache[searchQuery]);
        setShowSuggestion(true);
      } else {
        getSearchSuggestion();
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // So while calling getSuggestion function which is an async function should we not use await while calling it
  // seems like we don't need to need to understand this concept better.

  const getSearchSuggestion = async () => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      return;
    }
    const data = await fetch(YOUTUBE_SEARCH_SUGGESTION + `${searchQuery}`);
    const text = await data.text();
    const jsonString = text.match(/\((\[.*\])\)/s)[1];
    console.log('This is jsonString ', jsonString)
    const dataJSON = JSON.parse(jsonString);
    const suggestions = dataJSON[1].slice(1).map((item, index) => {
      console.log("This is suggestion items", item);
      return { id: index + 1, title: item[0] };
    });
    setSuggestions(suggestions);
    dispatch(cacheResult({ [searchQuery]: suggestions }));
    console.log({
      searchQuery,
      suggestions,
    });
  };

  const handleSearchVideos = () => {
    console.log("It is clicked");
  };

  useEffect(() => {
    console.log("searchCache updated:", searchCache);
  }, [searchCache]);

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

      <div className="col-span-10 px-10 relative ">
        <div className="">
          <input
            className="w-1/2 p-2  border border-b-black rounded-l-full px-5 py-3"
            type="text"
            value={searchQuery}
            onChange={handleSearch}
            onFocus={() => setShowSuggestion(true)}
            onBlur={() => setTimeout(() => setShowSuggestion(false), 150)}
          />
          <button className="border border-b-black px-5 py-3 rounded-r-full  bg-gray-100">
            🔍
          </button>
        </div>
        {showSuggestion && suggestions?.length > 0 && (
          <div className="absolute bg-white mx-5 py-2 px-5 w-[35rem]  border border-gray rounded-lg shadow-black">
            <ul>
              {suggestions.map((data) => (
                <li
                  key={data?.id}
                  className=" py-2 hover:bg-gray-100 z-100"
                  onMouseDown={(e) => handleSearchVideos(e)}
                >
                  🔍 {data?.title}
                </li>
              ))}
            </ul>
          </div>
        )}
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
