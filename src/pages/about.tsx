import React from 'react';
import { Button, Card, Typography } from 'antd';

const { Title, Paragraph } = Typography;

const About: React.FC = () => {
  return (
    <div>
      <Title level={1}>About Us</Title>
      <Card style={{ marginTop: 16 }}>
        <Paragraph>
          This is the about page content. Learn more about our company and mission here.
        </Paragraph>
        <Button type="primary">About Page Button</Button>
      </Card>
    </div>
  );
};

export default About;