import { useState } from "react";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { Alert, Button, Card, Form, Input, Select, Typography } from "antd";
import { useNavigate } from "react-router";
import { createTeacher } from "../../api/teachers";
import type { CreateTeacherInput } from "../../types/teacher";

const SUBJECT_OPTIONS = [
  "English Language",
  "Mother Tongue Language",
  "Mathematics",
  "Science",
  "Art",
  "Music",
  "Physical Education",
  "Social Studies",
  "Character and Citizenship Education",
].map((subject) => ({ value: subject, label: subject }));

function AddTeacherForm() {
  const navigate = useNavigate();
  const [form] = Form.useForm<CreateTeacherInput>();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleFinish(values: CreateTeacherInput) {
    if (submitting) {
      return;
    }

    setSubmitError(null);
    setSubmitting(true);

    try {
      await createTeacher(values);
      navigate("/teachers");
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Failed to add teacher.",
      );
      setSubmitting(false);
    }
  }

  return (
    <>
      <Typography.Title level={2} style={{ marginTop: 0 }}>
        Add Teacher
      </Typography.Title>
      <Card>
        <Form<CreateTeacherInput>
          form={form}
          layout="vertical"
          validateTrigger="onBlur"
          onFinish={handleFinish}
          onFinishFailed={() => setSubmitted(true)}
          onValuesChange={(changedValues) => {
            if (submitted) {
              void form
                .validateFields(Object.keys(changedValues))
                .catch(() => {});
            }
          }}
        >
          <Form.Item
            name="name"
            label="Name"
            rules={[
              {
                required: true,
                whitespace: true,
                message: "Enter the teacher's name.",
              },
            ]}
          >
            <Input placeholder="Name" />
          </Form.Item>

          <Form.Item
            name="subject"
            label="Subject"
            rules={[{ required: true, message: "Select a subject." }]}
          >
            <Select placeholder="Select a subject" options={SUBJECT_OPTIONS} />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email Address"
            rules={[
              { required: true, message: "Enter an email." },
              { type: "email", message: "Enter a valid email." },
            ]}
          >
            <Input placeholder="Email address" />
          </Form.Item>

          <Form.Item
            name="contactNumber"
            label="Work Contact Number"
            rules={[
              { required: true, message: "Enter a contact number." },
              {
                pattern: /^\d{8}$/,
                message: "Enter an 8-digit contact number.",
              },
            ]}
          >
            <Input
              placeholder="Work contact number"
              inputMode="numeric"
              maxLength={8}
            />
          </Form.Item>

          {submitError && (
            <Alert
              type="error"
              showIcon
              title={submitError}
              style={{ marginBottom: 16 }}
            />
          )}

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <Button
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate("/teachers")}
            >
              Back
            </Button>
            <Button type="primary" htmlType="submit" loading={submitting}>
              Add Teacher
            </Button>
          </div>
        </Form>
      </Card>
    </>
  );
}

export default AddTeacherForm;
