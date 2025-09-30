import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import './App.css';
import RoutesComponent from './routes/routes';
import { store, persistor } from './store';
import { useAppSelector } from './store/hooks';
import { getThemeConfig } from './theme/theme-token';

// Separate component to access Redux store
const ThemedApp = () => {
  const currentTheme = useAppSelector((state) => state.theme.currentTheme);
  const colorScheme = useAppSelector((state) => state.theme.colorScheme);
  const customColor = useAppSelector((state) => state.theme.customColor);
  const isDark = currentTheme === 'dark';
  
  return (
    <ConfigProvider theme={getThemeConfig(currentTheme, colorScheme, customColor)}>
      <div 
        className="App" 
        style={{ 
          fontFamily: "'Inter', sans-serif",
          backgroundColor: isDark ? '#0a0a0a' : '#f5f5f5',
          color: isDark ? '#ffffff' : '#000000',
          minHeight: '100vh'
        }}
      >
        <BrowserRouter>
          <RoutesComponent />
        </BrowserRouter>
      </div>
    </ConfigProvider>
  );
};

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemedApp />
      </PersistGate>
    </Provider>
  );
}

export default App;