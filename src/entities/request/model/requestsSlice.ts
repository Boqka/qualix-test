import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { nanoid } from 'nanoid';
import type { Request, RequestFormData } from './types';

type RequestsState = {
  items: Request[];
};

const initialState: RequestsState = {
  items: [],
};

export const requestsSlice = createSlice({
  name: 'requests',
  initialState,
  reducers: {
    addRequest: (state, action: PayloadAction<RequestFormData>) => {
      const newRequest: Request = {
        ...action.payload,
        id: nanoid(),
        createdAt: new Date().toISOString(),
      };
      state.items.unshift(newRequest);
    },
    deleteRequest: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((r) => r.id !== action.payload);
    },
    updateRequest: (state, action: PayloadAction<Request>) => {
      const index = state.items.findIndex((r) => r.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
  },
});

export const { addRequest, deleteRequest, updateRequest } = requestsSlice.actions;
