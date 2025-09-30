import React, { useEffect } from 'react';
import { Button, Card, Typography, Form, Input } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store';  // Use type-only import
import { setContactInfo } from '../store/contact-slice';

const { Title, Paragraph } = Typography;
const { TextArea } = Input;

const Contact: React.FC = () => {
  // Get contact information from Redux store
  const contact = useSelector((state: RootState) => state.contact);
  const dispatch = useDispatch();

  // Populate the form with default values from Redux on load
  useEffect(() => {
    // Optionally log the initial state from Redux
    console.log('Redux contact data:', contact);
  }, [contact]);

  const onFinish = (values: any) => {
    // Dispatch the updated form data to Redux
    dispatch(setContactInfo(values));

    // Log the values to the console
    console.log('Form submitted:', values);
  };

  return (
    <div>
      <Title level={1}>Contact Us</Title>
      <Card style={{ marginTop: 16 }}>
        <Paragraph>
          Get in touch with us using the form below.
        </Paragraph>
        <Form
          name="contact"
          layout="vertical"
          onFinish={onFinish}
          style={{ maxWidth: 600, marginTop: 20 }}
          initialValues={{
            name: contact.name,  // Pre-populate form fields with Redux state
            email: contact.email,
            message: contact.message,
          }}
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: 'Please input your name!' }]}

          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Please input your email!' },
              { type: 'email', message: 'Please enter a valid email!' },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Message"
            name="message"
            rules={[{ required: true, message: 'Please input your message!' }]}
          >
            <TextArea rows={4} />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              Send Message
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Contact;
