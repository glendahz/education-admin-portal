import { useEffect, useState } from "react";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { Alert, Button, Card, Form, Input, Select, Typography } from "antd";
import { Link, useNavigate } from "react-router";
import { createClass } from "../../api/classes";
import { getTeachers } from "../../api/teachers";
import type { CreateClassInput } from "../../types/class";
import type { TeacherRecord } from "../../types/teacher";

const LEVEL_OPTIONS = [
  "Primary 1",
  "Primary 2",
  "Primary 3",
  "Primary 4",
  "Primary 5",
  "Primary 6",
].map((level) => ({ value: level, label: level }));

function AddClassForm() {
  const navigate = useNavigate();
  const [form] = Form.useForm<CreateClassInput>();
  const [teachers, setTeachers] = useState<TeacherRecord[] | null>(null);
  const [teachersError, setTeachersError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    getTeachers()
      .then(setTeachers)
      .catch((err: unknown) => {
        setTeachers([]);
        setTeachersError(
          err instanceof Error ? err.message : "Failed to load teachers.",
        );
      });
  }, []);

  async function handleFinish(values: CreateClassInput) {
    if (submitting) {
      return;
    }

    setSubmitError(null);
    setSubmitting(true);

    try {
      await createClass(values);
      navigate("/classes");
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Failed to add class.",
      );
      setSubmitting(false);
    }
  }

  let teacherNotFound;
  if (teachers !== null && teachers.length === 0 && !teachersError) {
    teacherNotFound = (
      <div style={{ padding: 8 }}>
        <Typography.Text>No existing teachers.</Typography.Text>
        <div style={{ marginTop: 4 }}>
          <Link to="/teachers/new">Add a teacher</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Typography.Title level={2} style={{ marginTop: 0 }}>
        Add Class
      </Typography.Title>
      <Card>
        {teachersError && (
          <Alert
            type="error"
            showIcon
            title={teachersError}
            style={{ marginBottom: 16 }}
          />
        )}
        <Form<CreateClassInput>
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
            name="level"
            label="Class Level"
            rules={[{ required: true, message: "Select a level." }]}
          >
            <Select placeholder="Select a level" options={LEVEL_OPTIONS} />
          </Form.Item>

          <Form.Item
            name="name"
            label="Class Name"
            rules={[
              {
                required: true,
                whitespace: true,
                message: "Enter a class name.",
              },
            ]}
          >
            <Input placeholder="Class Name" />
          </Form.Item>

          <Form.Item
            name="teacherEmail"
            label="Form Teacher"
            rules={[{ required: true, message: "Assign a form teacher." }]}
          >
            <Select
              placeholder="Assign a form teacher"
              loading={teachers === null}
              disabled={teachersError !== null}
              notFoundContent={teacherNotFound}
              options={(teachers ?? []).map(({ email, name }) => ({
                value: email,
                label: name,
              }))}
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
              onClick={() => navigate("/classes")}
            >
              Back
            </Button>
            <Button type="primary" htmlType="submit" loading={submitting}>
              Add Class
            </Button>
          </div>
        </Form>
      </Card>
    </>
  );
}

export default AddClassForm;
