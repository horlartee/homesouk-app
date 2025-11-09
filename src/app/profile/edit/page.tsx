"use client";
import DashboardLayout from "@/layouts/DashboardLayout";
import Image from "next/image";
import { ProfileImage } from "../../../../public";
import { Form } from "antd";
import TextInput from "@/components/inputs/TextInput";
import AppButton from "@/components/buttons/AppButton";

const ProfileEdit = () => {
  const [form] = Form.useForm();
  const onFinish = (values: any) => {
    console.log("Received values of form: ", values);
  };
  return (
    <DashboardLayout>
      {" "}
      <div className="App__profile">
        <div className="App__profile-navigation">
          <button onClick={() => window.history.back()}>Back</button>
        </div>
        <div className="App__profile-header">
          <h1 className="mb-6">Edit Profile</h1>
          <Image
            src={ProfileImage}
            alt="profile-image"
            width={100}
            height={100}
            style={{
              borderRadius: "50%",
            }}
          />
          <h2>Benard Goodluck</h2>
          <p>benardgoodluck@gmail.com</p>
        </div>
        <div className="App__profile-form mt-[1rem]">
          <Form requiredMark={false} onFinish={onFinish} form={form}>
            <Form.Item
              name="fullname"
              label={<label>Full Name</label>}
              labelCol={{ span: 24 }}
              rules={[
                {
                  required: true,
                  message: "Please input your full name",
                },
              ]}
            >
              <TextInput />
            </Form.Item>
            <Form.Item
              name="phone"
              label={<label>Phone Number</label>}
              labelCol={{ span: 24 }}
              rules={[
                {
                  required: true,
                  message: "Please input your phone number",
                },
                {
                  pattern: /^[0-9]{11}$/,
                  message: "Please input a valid phone number",
                },
              ]}
            >
              <TextInput />
            </Form.Item>
            <Form.Item
              name="email"
              label={<label>Email</label>}
              labelCol={{ span: 24 }}
              rules={[
                {
                  required: true,
                  message: "Please input your email",
                },
                {
                  type: "email",
                  message: "Please input a valid email",
                },
              ]}
            >
              <TextInput />
            </Form.Item>
            <Form.Item>
              <AppButton label="Save" type="submit" />
            </Form.Item>
          </Form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ProfileEdit;
