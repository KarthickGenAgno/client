import React, { useState } from 'react';
import { Card, Typography, Row, Col, Button, Space, Input } from 'antd';
import { BulbOutlined, BulbFilled, CheckCircleFilled, BgColorsOutlined, FormatPainterOutlined } from '@ant-design/icons';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { setTheme, setColorScheme, setCustomColor } from '../store/theme-slice';
import { colorSchemes, type ColorScheme } from '../theme/color-schemes';

const { Title, Paragraph } = Typography;

const ThemePicker: React.FC = () => {
  const dispatch = useAppDispatch();
  const currentTheme = useAppSelector((state) => state.theme.currentTheme);
  const currentColor = useAppSelector((state) => state.theme.colorScheme);
  const customColorValue = useAppSelector((state) => state.theme.customColor);
  
  const [tempCustomColor, setTempCustomColor] = useState(customColorValue || '#8b5cf6');

  const handleThemeChange = (theme: 'light' | 'dark') => {
    dispatch(setTheme(theme));
  };

  const handleColorChange = (color: Exclude<ColorScheme, 'custom'>) => {
    dispatch(setColorScheme(color));
  };

  const handleCustomColorChange = (color: string) => {
    setTempCustomColor(color);
  };

  const handleApplyCustomColor = () => {
    dispatch(setCustomColor(tempCustomColor));
  };

  // Get active color (custom or preset)
  const activeColor = currentColor === 'custom' && customColorValue 
    ? customColorValue 
    : currentColor !== 'custom' 
    ? colorSchemes[currentColor].primary 
    : '#22c55e';

  const themeOptions = [
    {
      key: 'light',
      title: 'Light Mode',
      description: 'Clean and bright interface',
      icon: <BulbOutlined className="text-5xl" />,
      preview: {
        background: '#f0f0f0',
        text: '#000',
      },
    },
    {
      key: 'dark',
      title: 'Dark Mode',
      description: 'Easy on the eyes',
      icon: <BulbFilled className="text-5xl" />,
      preview: {
        background: '#1f1f1f',
        text: '#fff',
      },
    },
  ];

  return (
    <div className="p-2">
      <Title level={1} className="mb-2">Theme Configuration</Title>
      <Paragraph className="text-base mb-8 opacity-70">
        Customize your experience by selecting a mode and color scheme.
      </Paragraph>

      {/* Theme Mode Selection */}
      <Card className="mb-8 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <BulbOutlined className="text-xl" />
          <Title level={3} className="mb-0">Theme Mode</Title>
        </div>
        <Paragraph type="secondary" className="mb-6">
          Choose between light and dark mode
        </Paragraph>
        <Row gutter={[16, 16]}>
          {themeOptions.map((option) => (
            <Col xs={24} sm={12} key={option.key}>
              <Card
                hoverable
                className="relative transition-all duration-300 cursor-pointer"
                style={{
                  border: currentTheme === option.key ? `2px solid ${activeColor}` : '1px solid #d9d9d9',
                }}
                onClick={() => handleThemeChange(option.key as 'light' | 'dark')}
              >
                {currentTheme === option.key && (
                  <CheckCircleFilled
                    className="absolute top-4 right-4 text-2xl"
                    style={{ color: activeColor }}
                  />
                )}
                <Space direction="vertical" size="middle" className="w-full text-center">
                  <div style={{ color: activeColor }}>
                    {option.icon}
                  </div>
                  <div>
                    <Title level={4} className="mb-1">
                      {option.title}
                    </Title>
                    <Paragraph type="secondary" className="mb-0">
                      {option.description}
                    </Paragraph>
                  </div>

                  {/* Theme Preview */}
                  <div
                    className="h-20 rounded-lg border border-gray-200 p-3 flex flex-col justify-between"
                    style={{ background: option.preview.background }}
                  >
                    <div
                      className="w-3/5 h-2 rounded"
                      style={{
                        background: option.preview.text,
                        opacity: 0.8,
                      }}
                    />
                    <div
                      className="w-2/5 h-2 rounded"
                      style={{ background: activeColor }}
                    />
                  </div>

                  <Button
                    type={currentTheme === option.key ? 'primary' : 'default'}
                    block
                    size="large"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleThemeChange(option.key as 'light' | 'dark');
                    }}
                  >
                    {currentTheme === option.key ? 'Active Theme' : 'Select Theme'}
                  </Button>
                </Space>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* Color Scheme Selection */}
      <Card className="shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <BgColorsOutlined className="text-xl" />
          <Title level={3} className="mb-0">Color Scheme</Title>
        </div>
        <Paragraph type="secondary" className="mb-6">
          Select your preferred primary color
        </Paragraph>
        <Row gutter={[16, 16]}>
          {/* Preset Colors */}
          {(Object.keys(colorSchemes) as Exclude<ColorScheme, 'custom'>[]).map((colorKey) => {
            const color = colorSchemes[colorKey];
            return (
              <Col xs={12} sm={8} md={6} lg={4} key={colorKey} style={{ display: 'flex' }}>
                <Card
                  hoverable
                  className="relative cursor-pointer transition-all duration-300"
                  style={{
                    border: currentColor === colorKey ? `2px solid ${color.primary}` : '1px solid #d9d9d9',
                    height: '100%',
                    width: '100%',
                  }}
                  bodyStyle={{ padding: 16, display: 'flex', flexDirection: 'column', height: '100%' }}
                  onClick={() => handleColorChange(colorKey)}
                >
                  {currentColor === colorKey && (
                    <CheckCircleFilled
                      className="absolute top-2 right-2 text-lg z-10"
                      style={{ color: color.primary }}
                    />
                  )}
                  <Space direction="vertical" size="small" className="w-full text-center" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    {/* Color Circle */}
                    <div
                      className="w-15 h-15 rounded-full mx-auto"
                      style={{
                        width: '60px',
                        height: '60px',
                        background: `linear-gradient(135deg, ${color.primaryLight} 0%, ${color.primary} 50%, ${color.primaryDark} 100%)`,
                        boxShadow: `0 4px 12px ${color.primary}40`,
                      }}
                    />
                    <Title level={5} className="mb-1 text-sm">
                      {color.name}
                    </Title>
                    <Paragraph type="secondary" className="mb-0 text-xs">
                      {color.description}
                    </Paragraph>
                  </Space>
                </Card>
              </Col>
            );
          })}

          {/* Custom Color Picker */}
          <Col xs={12} sm={8} md={6} lg={4} style={{ display: 'flex' }}>
            <Card
              hoverable
              className="relative cursor-pointer transition-all duration-300 overflow-hidden"
              style={{
                border: currentColor === 'custom' ? `2px solid ${activeColor}` : '1px solid #d9d9d9',
                background: currentColor === 'custom' 
                  ? `linear-gradient(135deg, ${tempCustomColor}15 0%, ${tempCustomColor}05 100%)`
                  : 'white',
                height: '100%',
                width: '100%',
              }}
              bodyStyle={{ padding: 16, display: 'flex', flexDirection: 'column', height: '100%' }}
            >
              {currentColor === 'custom' && (
                <CheckCircleFilled
                  className="absolute top-2 right-2 text-lg z-10"
                  style={{ color: activeColor }}
                />
              )}
              <Space direction="vertical" size="small" className="w-full text-center" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  {/* Enhanced Color Picker Circle with Rainbow Border */}
                  <div className="relative mx-auto group" style={{ width: '60px', height: '60px', marginBottom: '12px' }}>
                    <div 
                      className="absolute inset-0 rounded-full animate-spin-slow"
                      style={{
                        background: 'conic-gradient(from 0deg, #ef4444, #f97316, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)',
                        padding: '3px',
                        animation: 'spin 3s linear infinite',
                      }}
                    >
                      <div className="w-full h-full rounded-full bg-white" />
                    </div>
                    <input
                      type="color"
                      value={tempCustomColor}
                      onChange={(e) => handleCustomColorChange(e.target.value)}
                      className="absolute inset-0 w-full h-full rounded-full cursor-pointer opacity-0 z-10"
                    />
                    <div 
                      className="absolute inset-1 rounded-full transition-transform group-hover:scale-95"
                      style={{ 
                        backgroundColor: tempCustomColor,
                        boxShadow: `0 8px 16px ${tempCustomColor}60, inset 0 2px 8px rgba(255,255,255,0.3)`
                      }}
                    />
                    <FormatPainterOutlined 
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-xl z-5 pointer-events-none"
                      style={{ 
                        filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))',
                        mixBlendMode: 'difference'
                      }}
                    />
                  </div>
                  <Title level={5} className="mb-1 text-sm font-semibold">
                    Custom
                  </Title>
                  <Paragraph type="secondary" className="mb-0 text-xs">
                    Create your own
                  </Paragraph>
                </div>
                <Button
                  type="primary"
                  size="small"
                  block
                  icon={<FormatPainterOutlined />}
                  onClick={handleApplyCustomColor}
                  style={{
                    background: tempCustomColor,
                    borderColor: tempCustomColor,
                    marginTop: '8px',
                  }}
                >
                  Apply
                </Button>
              </Space>
            </Card>
          </Col>
        </Row>

        {/* Custom Color Input */}
        {currentColor === 'custom' && (
          <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <Title level={5} className="mb-3">Custom Color Details</Title>
            <Space direction="vertical" className="w-full">
              <div className="flex items-center gap-3">
                <Input
                  value={tempCustomColor}
                  onChange={(e) => handleCustomColorChange(e.target.value)}
                  placeholder="#8b5cf6"
                  className="flex-1"
                  prefix="#"
                  maxLength={7}
                />
                <Button type="primary" onClick={handleApplyCustomColor}>
                  Apply Color
                </Button>
              </div>
              <Paragraph type="secondary" className="mb-0 text-xs">
                Enter a hex color code (e.g., #8b5cf6) or use the color picker above
              </Paragraph>
            </Space>
          </div>
        )}
      </Card>

      {/* Current Settings */}
      <Card className="mt-8 shadow-sm">
        <Title level={4} className="mb-4">Current Settings</Title>
        <Space direction="vertical" className="w-full">
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="font-medium">Mode:</span>
            <span className="capitalize">{currentTheme}</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="font-medium">Color:</span>
            <span className="capitalize">
              {currentColor === 'custom' ? 'Custom' : colorSchemes[currentColor].name}
            </span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="font-medium">Hex Code:</span>
            <div className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-full border border-gray-300"
                style={{ backgroundColor: activeColor }}
              />
              <span className="font-mono text-sm">{activeColor}</span>
            </div>
          </div>
        </Space>
      </Card>
    </div>
  );
};

export default ThemePicker;