import type { CSSProperties } from "react";
import { ConfigProvider, Layout } from "antd";
import { Navigate, Route, Routes } from "react-router";
import NavBar from "./components/NavBar";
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
            <Route path="/teachers" element={<p>[Teacher Page]</p>} />
            <Route path="/classes" element={<p>[Class Page]</p>} />
            <Route path="*" element={<Navigate to="/classes" replace />} />
          </Routes>
        </Content>
      </Layout>
    </ConfigProvider>
  );
}

export default App;
