import { useEffect, useState } from "react";
import { PlusOutlined } from "@ant-design/icons";
import { Alert, Button, Card, Spin, Typography } from "antd";
import { useNavigate } from "react-router";
import { getClasses } from "../../api/classes";
import EmptyState from "../../components/EmptyState";
import type { ClassRecord } from "../../types/class";
import ClassesTable from "./ClassesTable";

function ClassesPage() {
  const navigate = useNavigate();
  const [classes, setClasses] = useState<ClassRecord[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getClasses()
      .then(setClasses)
      .catch((err: unknown) =>
        setError(
          err instanceof Error ? err.message : "Failed to load classes.",
        ),
      );
  }, []);

  let content;
  if (error) {
    content = <Alert type="error" showIcon title={error} />;
  } else if (classes === null) {
    content = <Spin style={{ display: "block", margin: "80px auto" }} />;
  } else if (classes.length === 0) {
    content = (
      <EmptyState
        description="There are no existing classes yet."
        actionLabel="Add Class"
        onAction={() => navigate("/classes/new")}
      />
    );
  } else {
    content = <ClassesTable classes={classes} />;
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
          Classes
        </Typography.Title>
        {classes !== null && classes.length > 0 && (
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate("/classes/new")}
          >
            Add Class
          </Button>
        )}
      </div>
      <Card>{content}</Card>
    </>
  );
}

export default ClassesPage;
