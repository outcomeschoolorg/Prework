import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api, setAuthToken } from "../../api/client";

const initialState = {
  token: localStorage.getItem("os_auth_token") || null,
  user: null,
  loading: false,
  error: null,
};

const storedToken = initialState.token;
if (storedToken) {
  setAuthToken(storedToken);
}

export const loginUser = createAsyncThunk(
  "auth/login",
  async (payload, thunkAPI) => {
    try {
      const { data } = await api.login(payload);
      if (
        data.status !== true ||
        typeof data.token !== "string" ||
        !data.token
      ) {
        return thunkAPI.rejectWithValue(data.message || "Login failed");
      }
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Login failed",
      );
    }
  },
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async (payload, thunkAPI) => {
    try {
      const { data } = await api.register(payload);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Registration failed",
      );
    }
  },
);

export const fetchProfile = createAsyncThunk(
  "auth/profile",
  async (_tokenAtRequest, thunkAPI) => {
    try {
      const { data } = await api.profile();
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch profile",
      );
    }
  },
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, thunkAPI) => {
    try {
      await api.logout();
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Logout failed",
      );
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.token = false;
      state.user = null;
      state.error = null;
      setAuthToken(null);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token || true;
        state.user = action.payload.data;
        setAuthToken(action.payload.token);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        setAuthToken(null);
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        if (action.meta.arg !== state.token) return;
        state.loading = false;
        const profileToken =
          typeof action.payload.token === "string"
            ? action.payload.token
            : state.token;
        state.token = profileToken || true;
        state.user = action.payload.data;
        setAuthToken(profileToken);
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        if (action.meta.arg !== state.token) return;
        state.loading = false;
        state.token = false;
        state.user = null;
        setAuthToken(null);
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.token = false;
        state.user = null;
        state.error = null;
        setAuthToken(null);
      })
      .addCase(logoutUser.rejected, (state) => {
        setAuthToken(null);
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
