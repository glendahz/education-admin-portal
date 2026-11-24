import { Table } from "antd";
import type { TableColumnsType } from "antd";
import type { TeacherRecord } from "../../types/teacher";

const columns: TableColumnsType<TeacherRecord> = [
  {
    title: "#",
    width: 56,
    render: (_value, _record, index) => index + 1,
  },
  { title: "Name", dataIndex: "name" },
  { title: "Subject", dataIndex: "subject" },
  { title: "Email", dataIndex: "email" },
  { title: "Work Contact", dataIndex: "contactNumber" },
];

interface TeachersTableProps {
  teachers: TeacherRecord[];
}

function TeachersTable({ teachers }: TeachersTableProps) {
  return (
    <Table
      columns={columns}
      dataSource={teachers}
      rowKey="email"
      pagination={false}
    />
  );
}

export default TeachersTable;
