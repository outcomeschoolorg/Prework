import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../api/client";

const initialState = {
  answers: {},
  currentIndex: 0,
  startedAt: 0,
  completedAt: 0,
  result: null,
  saving: false,
  error: null,
};

export const saveAssessmentRecord = createAsyncThunk(
  "assessment/saveRecord",
  async ({ userId, summaryTextPayload }, thunkAPI) => {
    try {
      const { data } = await api.saveAssessmentRecord(
        userId,
        summaryTextPayload,
      );
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to save assessment record",
      );
    }
  },
);

const assessmentSlice = createSlice({
  name: "assessment",
  initialState,
  reducers: {
    answerQuestion(state, action) {
      const { questionNumber, option } = action.payload;
      state.answers[questionNumber] = option;
    },
    setCurrentIndex(state, action) {
      state.currentIndex = action.payload;
    },
    startAssessment(state) {
      if (!state.startedAt) {
        state.startedAt = Date.now();
      }
    },
    submitAssessmentResult(state, action) {
      state.result = action.payload;
      state.completedAt = Date.now();
    },
    clearAssessment(state) {
      state.answers = {};
      state.currentIndex = 0;
      state.startedAt = 0;
      state.completedAt = 0;
      state.result = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(saveAssessmentRecord.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(saveAssessmentRecord.fulfilled, (state) => {
        state.saving = false;
      })
      .addCase(saveAssessmentRecord.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload;
      });
  },
});

export const {
  answerQuestion,
  setCurrentIndex,
  startAssessment,
  submitAssessmentResult,
  clearAssessment,
} = assessmentSlice.actions;
export default assessmentSlice.reducer;
