import { ConfigProvider, Layout } from "antd";
import type { CSSProperties } from "react";
import { Navigate, Route, Routes } from "react-router";
import NavBar from "./components/NavBar";
import AddClassForm from "./features/classes/AddClassForm";
import ClassesPage from "./features/classes/ClassesPage";
import AddTeacherForm from "./features/teachers/AddTeacherForm";
import TeachersPage from "./features/teachers/TeachersPage";
import { appTheme } from "./theme";

const { Content } = Layout;

const contentStyle: CSSProperties = {
  padding: 24,
};

function App() {
  return (
    <ConfigProvider theme={appTheme}>
      <Layout style={{ minHeight: "100vh" }}>
        <NavBar />
        <Content style={contentStyle}>
          <Routes>
            <Route path="/teachers/new" element={<AddTeacherForm />} />
            <Route path="/teachers" element={<TeachersPage />} />
            <Route path="/classes/new" element={<AddClassForm />} />
            <Route path="/classes" element={<ClassesPage />} />
            <Route path="*" element={<Navigate to="/classes" replace />} />
          </Routes>
        </Content>
      </Layout>
    </ConfigProvider>
  );
}

export default App;
