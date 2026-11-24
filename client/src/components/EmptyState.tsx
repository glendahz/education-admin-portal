import { PlusOutlined } from "@ant-design/icons";
import { Button, Typography } from "antd";

interface EmptyStateProps {
  description: string;
  actionLabel: string;
  onAction?: () => void;
}

function EmptyState({ description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        minHeight: "60vh",
      }}
    >
      <Typography.Text strong>{description}</Typography.Text>
      <Button type="primary" icon={<PlusOutlined />} onClick={onAction}>
        {actionLabel}
      </Button>
    </div>
  );
}

export default EmptyState;
