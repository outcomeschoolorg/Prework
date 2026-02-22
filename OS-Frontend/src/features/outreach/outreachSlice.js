import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../../api/client';

const initialState = {
  volunteers: [],
  careerQuiz: [],
  contacts: [],
  loading: false,
  error: null,
  formStatus: null,
};

export const fetchOutreachData = createAsyncThunk('outreach/fetchAll', async (_, thunkAPI) => {
  try {
    const [volunteersRes, careerRes, contactRes] = await Promise.all([
      api.allVolunteers(),
      api.allCareerQuiz(),
      api.allContact(),
    ]);

    return {
      volunteers: volunteersRes.data.data || [],
      careerQuiz: careerRes.data.data || [],
      contacts: contactRes.data.data || [],
    };
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to fetch outreach data');
  }
});

export const submitVolunteerForm = createAsyncThunk('outreach/submitVolunteer', async (payload, thunkAPI) => {
  try {
    const { data } = await api.submitVolunteer(payload);
    return data.message;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to submit volunteer form');
  }
});

export const submitCareerQuizForm = createAsyncThunk('outreach/submitCareer', async (payload, thunkAPI) => {
  try {
    const { data } = await api.submitCareerQuiz(payload);
    return data.message;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to submit career quiz');
  }
});

export const submitContactForm = createAsyncThunk('outreach/submitContact', async (payload, thunkAPI) => {
  try {
    const { data } = await api.submitContact(payload);
    return data.message;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to submit contact form');
  }
});

export const deleteOutreachItem = createAsyncThunk('outreach/delete', async ({ type, id }, thunkAPI) => {
  try {
    if (type === 'volunteer') await api.deleteVolunteer(id);
    if (type === 'career') await api.deleteCareerQuiz(id);
    if (type === 'contact') await api.deleteContact(id);
    thunkAPI.dispatch(fetchOutreachData());
    return true;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to delete item');
  }
});

const outreachSlice = createSlice({
  name: 'outreach',
  initialState,
  reducers: {
    clearFormStatus(state) {
      state.formStatus = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOutreachData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOutreachData.fulfilled, (state, action) => {
        state.loading = false;
        state.volunteers = action.payload.volunteers;
        state.careerQuiz = action.payload.careerQuiz;
        state.contacts = action.payload.contacts;
      })
      .addCase(fetchOutreachData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(submitVolunteerForm.fulfilled, (state, action) => {
        state.formStatus = action.payload;
      })
      .addCase(submitCareerQuizForm.fulfilled, (state, action) => {
        state.formStatus = action.payload;
      })
      .addCase(submitContactForm.fulfilled, (state, action) => {
        state.formStatus = action.payload;
      })
      .addCase(submitVolunteerForm.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(submitCareerQuizForm.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(submitContactForm.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(deleteOutreachItem.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { clearFormStatus } = outreachSlice.actions;
export default outreachSlice.reducer;
