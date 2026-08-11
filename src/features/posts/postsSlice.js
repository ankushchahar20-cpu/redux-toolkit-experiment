import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  entities: {},
  ids: [],
};

const postsSlice = createSlice({
  name: "posts",
  initialState,

  reducers: {
    addPost: (state, action) => {
      const post = action.payload;

      state.entities[post.id] = post;
      state.ids.push(post.id);
    },

    updatePost: (state, action) => {
      const post = action.payload;

      if (state.entities[post.id]) {
        state.entities[post.id] = post;
      }
    },

    deletePost: (state, action) => {
      const postId = action.payload;

      delete state.entities[postId];
      state.ids = state.ids.filter((id) => id !== postId);
    },
  },
});

export const { addPost, updatePost, deletePost } = postsSlice.actions;

export default postsSlice.reducer;