import React, { useEffect, useRef } from "react";
import { ChatMessage } from "./ChatMessage";
import { useDispatch, useSelector } from "react-redux";
import { addMessages } from "../utils/chatSlice";
import { randomessage, randomNameGenerator } from "../utils/helperFunction";

export const LiveChat = () => {
  const dispatch = useDispatch();
  const chats = useSelector((store) => store.chat.messages);
  const chatMessage = useRef(null);
  useEffect(() => {
    const i = setInterval(() => {
      dispatch(
        addMessages({
          name: randomNameGenerator(),
          message: randomessage(20),
        }),
      );
    }, 2000000);
    return () => clearInterval(i);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("This is ");
    dispatch(
      addMessages({
        name: "Pema" + randomNameGenerator(),
        message: chatMessage.current.value,
      }),
    );
    chatMessage.current.value = "";
  };
  return (
    <div className="p-4 ml-2 border border-black w-full bg-slate-100 rounded-lgflex flex-col-reverse">
      <div className="  h-150 overflow-y-scroll ">
        {chats.map((data, index) => (
          <ChatMessage name={data?.name} message={data?.message} key={index} />
        ))}
      </div>

      <form className="shadow-sm" onSubmit={(e) => handleSubmit(e)}>
        <input
          className="px-5 py-2 m-2 w-3/4 bg-white rounded-xl"
          type="text"
          ref={chatMessage}
        />
        <button className="text-xl bg-green-200" type="submit">✈️</button>
      </form>
    </div>
  );
};
