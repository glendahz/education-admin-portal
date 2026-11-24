import { useEffect, useState } from "react";
import { PlusOutlined } from "@ant-design/icons";
import { Alert, Button, Card, Spin, Typography } from "antd";
import { useNavigate } from "react-router";
import { getTeachers } from "../../api/teachers";
import EmptyState from "../../components/EmptyState";
import type { TeacherRecord } from "../../types/teacher";
import TeachersTable from "./TeachersTable";

function TeachersPage() {
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState<TeacherRecord[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getTeachers()
      .then(setTeachers)
      .catch((err: unknown) =>
        setError(
          err instanceof Error ? err.message : "Failed to load teachers.",
        ),
      );
  }, []);

  let content;
  if (error) {
    content = <Alert type="error" showIcon title={error} />;
  } else if (teachers === null) {
    content = <Spin style={{ display: "block", margin: "80px auto" }} />;
  } else if (teachers.length === 0) {
    content = (
      <EmptyState
        description="There are no existing teachers yet."
        actionLabel="Add Teacher"
        onAction={() => navigate("/teachers/new")}
      />
    );
  } else {
    content = <TeachersTable teachers={teachers} />;
  }

  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <Typography.Title level={2} style={{ margin: 0 }}>
          Teachers
        </Typography.Title>
        {teachers !== null && teachers.length > 0 && (
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate("/teachers/new")}
          >
            Add Teacher
          </Button>
        )}
      </div>
      <Card>{content}</Card>
    </>
  );
}

export default TeachersPage;
