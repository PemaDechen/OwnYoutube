import { createSlice } from "@reduxjs/toolkit";

const ChatSlice = createSlice({
  name: "chat",
  initialState: { messages: [] },
  reducers: {
    addMessages: (state, action) => {
      if (state.messages.length >= 30) {
        state.messages = state.messages.slice(1);
      }
      state.messages.unshift(action.payload);
    },
  },
});

export default ChatSlice.reducer;
export const { addMessages } = ChatSlice.actions;
