import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchTodos = createAsyncThunk(
  "todos/fetchTodos",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("https://dummyjson.com/todos");
      if (!res.ok) {
        const text = await res.text();
        return rejectWithValue(text || "Failed to fetch");
      }
      const json = await res.json(); // { todos: [...], total, skip, limit }
      return json.todos;
    } catch (err) {
      return rejectWithValue(err.message || "Network error");
    }
  }
);

const todosSlice = createSlice({
  name: "todos",
  initialState: {
    items: [],
    loading: false,
    error: null
  },
  reducers: {
    clearTodos(state) {
      state.items = [];
      state.loading = false;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch todos";
      });
  }
});

export const { clearTodos } = todosSlice.actions;
export default todosSlice.reducer;
