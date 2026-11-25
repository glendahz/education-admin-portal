import { Table } from "antd";
import type { TableColumnsType } from "antd";
import type { ClassRecord } from "../../types/class";

const columns: TableColumnsType<ClassRecord> = [
  {
    title: "#",
    width: 56,
    render: (_value, _record, index) => index + 1,
  },
  { title: "Class Level", dataIndex: "level" },
  { title: "Class Name", dataIndex: "name" },
  { title: "Form Teacher", dataIndex: ["formTeacher", "name"] },
];

interface ClassesTableProps {
  classes: ClassRecord[];
}

function ClassesTable({ classes }: ClassesTableProps) {
  return (
    <Table
      columns={columns}
      dataSource={classes}
      rowKey="name"
      pagination={false}
    />
  );
}

export default ClassesTable;
