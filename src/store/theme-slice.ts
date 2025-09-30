import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type ThemeType = 'light' | 'dark';
type ColorScheme = 'green' | 'blue' | 'purple' | 'orange' | 'red' | 'cyan' | 'custom';

interface ThemeState {
  currentTheme: ThemeType;
  colorScheme: ColorScheme;
  customColor: string | null;
}

const initialState: ThemeState = {
  currentTheme: 'light',
  colorScheme: 'green',
  customColor: null,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<ThemeType>) => {
      state.currentTheme = action.payload;
      // Add/remove dark class to body for additional styling
      if (action.payload === 'dark') {
        document.body.classList.add('dark-theme');
      } else {
        document.body.classList.remove('dark-theme');
      }
    },
    toggleTheme: (state) => {
      const newTheme = state.currentTheme === 'light' ? 'dark' : 'light';
      state.currentTheme = newTheme;
      // Add/remove dark class to body
      if (newTheme === 'dark') {
        document.body.classList.add('dark-theme');
      } else {
        document.body.classList.remove('dark-theme');
      }
    },
    setColorScheme: (state, action: PayloadAction<ColorScheme>) => {
      state.colorScheme = action.payload;
      // Reset custom color when selecting a preset
      if (action.payload !== 'custom') {
        state.customColor = null;
      }
    },
    setCustomColor: (state, action: PayloadAction<string>) => {
      state.customColor = action.payload;
      state.colorScheme = 'custom';
    },
  },
});

export const { setTheme, toggleTheme, setColorScheme, setCustomColor } = themeSlice.actions;
export default themeSlice.reducer;