import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type FilterState = {
  subject: string;
};

const initialState: FilterState = {
  subject: '',
};

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setSubject: (state, action: PayloadAction<string>) => {
      state.subject = action.payload;
    },
  },
});

export const { setSubject } = filterSlice.actions;
export default filterSlice.reducer;