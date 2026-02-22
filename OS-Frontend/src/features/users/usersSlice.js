import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../../api/client';

const initialState = {
  students: [],
  instructors: [],
  management: [],
  loading: false,
  error: null,
};

export const fetchUsers = createAsyncThunk('users/fetch', async (_, thunkAPI) => {
  try {
    const [studentsRes, instructorsRes, managementRes] = await Promise.all([
      api.students(),
      api.instructors(),
      api.management(),
    ]);

    return {
      students: studentsRes.data.data || [],
      instructors: instructorsRes.data.data || [],
      management: managementRes.data.data || [],
    };
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to fetch users');
  }
});

export const deleteUser = createAsyncThunk('users/deleteUser', async ({ role, id }, thunkAPI) => {
  try {
    if (role === 'student') await api.deleteStudent(id);
    if (role === 'management') await api.deleteManagement(id);
    if (role === 'instructor') await api.deleteInstructor(id);
    thunkAPI.dispatch(fetchUsers());
    return { role, id };
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to delete user');
  }
});

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.students = action.payload.students;
        state.instructors = action.payload.instructors;
        state.management = action.payload.management;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default usersSlice.reducer;
