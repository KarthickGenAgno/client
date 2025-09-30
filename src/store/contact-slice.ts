import  { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface ContactState {
  name: string;
  email: string;
  message: string;
}

const initialState: ContactState = {
  name: 'John Doe', // Default values
  email: 'johndoe@example.com',
  message: 'Hello! I would like to get in touch.',
};

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    setContactInfo: (state, action: PayloadAction<ContactState>) => {
      state.name = action.payload.name;
      state.email = action.payload.email;
      state.message = action.payload.message;
    },
  },
});

export const { setContactInfo } = contactSlice.actions;
export default contactSlice.reducer;
