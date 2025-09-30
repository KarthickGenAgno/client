import React from 'react';
import { Button, Card, Typography } from 'antd';

const { Title, Paragraph } = Typography;

const Home: React.FC = () => {
  return (
    <div>
      <Title level={1}>Welcome to Home Page</Title>
      <Card style={{ marginTop: 16 }}>
        <Paragraph>
          This is the home page content. You can navigate to different pages using the sidebar navigation.
        </Paragraph>
        <Button type="primary">Home Page Button</Button>
      </Card>
    </div>
  );
};

export default Home;