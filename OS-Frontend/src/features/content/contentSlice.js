import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../../api/client';

const initialState = {
  blogs: [],
  events: [],
  loading: false,
  error: null,
};

export const fetchBlogs = createAsyncThunk('content/fetchBlogs', async (_, thunkAPI) => {
  try {
    const { data } = await api.blogs();
    return data.data || [];
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to fetch blogs');
  }
});

export const fetchEvents = createAsyncThunk('content/fetchEvents', async (_, thunkAPI) => {
  try {
    const { data } = await api.events();
    return data.data || [];
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to fetch events');
  }
});

export const saveBlog = createAsyncThunk('content/saveBlog', async ({ id, formData }, thunkAPI) => {
  try {
    if (id) {
      await api.editBlog(id, formData);
    } else {
      await api.addBlog(formData);
    }
    thunkAPI.dispatch(fetchBlogs());
    return true;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to save blog');
  }
});

export const removeBlog = createAsyncThunk('content/removeBlog', async (id, thunkAPI) => {
  try {
    await api.deleteBlog(id);
    thunkAPI.dispatch(fetchBlogs());
    return id;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to delete blog');
  }
});

export const saveEvent = createAsyncThunk('content/saveEvent', async ({ id, formData }, thunkAPI) => {
  try {
    if (id) {
      await api.editEvent(id, formData);
    } else {
      await api.addEvent(formData);
    }
    thunkAPI.dispatch(fetchEvents());
    return true;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to save event');
  }
});

export const removeEvent = createAsyncThunk('content/removeEvent', async (id, thunkAPI) => {
  try {
    await api.deleteEvent(id);
    thunkAPI.dispatch(fetchEvents());
    return id;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to delete event');
  }
});

const contentSlice = createSlice({
  name: 'content',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        state.loading = false;
        state.blogs = action.payload;
      })
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.events = action.payload;
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(saveBlog.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(saveEvent.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(removeBlog.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(removeEvent.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default contentSlice.reducer;
