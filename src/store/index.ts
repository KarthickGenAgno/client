import { configureStore } from '@reduxjs/toolkit';
import contactReducer from './contact-slice';
import themeReducer from './theme-slice';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage/session';  // sessionStorage
import localStorage from 'redux-persist/es/storage';

// Persist config for contact slice in sessionStorage
const contactPersistConfig = {
  key: 'contact',
  storage,  // Use sessionStorage
};

// Persist config for theme slice in localStorage (for persistence across sessions)
const themePersistConfig = {
  key: 'theme',
  storage: localStorage  // Use localStorage for theme
};

// Wrap reducers with persistReducer
const persistedContactReducer = persistReducer(contactPersistConfig, contactReducer);
const persistedThemeReducer = persistReducer(themePersistConfig, themeReducer);

export const store = configureStore({
  reducer: {
    contact: persistedContactReducer,
    theme: persistedThemeReducer,  // Add theme reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types from redux-persist
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;