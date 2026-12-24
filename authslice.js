import { createSlice, createAsyncThunk, isPending, isRejected } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/users';

// Safely read user from localStorage
const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem('user'));
  } catch {
    return null;
  }
};

const storedUser = getStoredUser();

export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const normalizedEmail = userData.email.trim().toLowerCase();

      // 1. Check if a user with this email already exists
      const existing = await axios.get(API_URL, {
        params: { email: normalizedEmail },
      });

      if (existing.data.length > 0) {
        return rejectWithValue('Yeh email already registered hai.');
      }

      // 2. Create new user
      const response = await axios.post(API_URL, {
        fullName: userData.fullName.trim(),
        email: normalizedEmail,
        password: userData.password,
      });

      const userToSave = {
        id: response.data.id,
        fullName: response.data.fullName,
        email: response.data.email,
      };

      localStorage.setItem('user', JSON.stringify(userToSave));
      return userToSave;
    } catch {
      return rejectWithValue('Registration fail ho gaya. Dobara try karein.');
    }
  }
);

export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      // Fixed: Using params instead of unquoted template literal
      const response = await axios.get(API_URL, {
        params: { email: email.trim().toLowerCase() },
      });

      const user = response.data[0];

      if (!user || user.password !== password) {
        return rejectWithValue('Invalid email ya password.');
      }

      const userToSave = {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
      };

      localStorage.setItem('user', JSON.stringify(userToSave));
      return userToSave;
    } catch {
      return rejectWithValue('Login fail ho gaya. Server check karein.');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: storedUser,
    isAuthenticated: Boolean(storedUser),
    loading: false,
    error: null,
    successMessage: null,
    activeModal: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      state.successMessage = null;
      localStorage.removeItem('user');
    },
    openModal: (state, action) => {
      state.activeModal = action.payload;
      state.error = null;
      state.successMessage = null;
    },
    closeModal: (state) => {
      state.activeModal = null;
      state.error = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.successMessage = 'Registration successful!';
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.successMessage = 'Login successful!';
      })
      // Handles pending state for both registerUser and loginUser
      .addMatcher(isPending(registerUser, loginUser), (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      // Handles rejected state for both registerUser and loginUser
      .addMatcher(isRejected(registerUser, loginUser), (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, openModal, closeModal } = authSlice.actions;
export default authSlice.reducer;
