import type { CSSProperties } from "react";
import { ConfigProvider, Layout, Menu, theme } from "antd";
import { Link, useLocation } from "react-router";
import mortarboardLogo from "../assets/mortarboard.svg";

const NAV_ITEMS = [
  { key: "/classes", label: "Classes" },
  { key: "/teachers", label: "Teachers" },
];

const linkStyle: CSSProperties = {
  display: "inline-block",
  paddingInline: 16,
  color: "inherit",
  textDecoration: "none",
};

const menuStyle: CSSProperties = {
  flex: 1,
  minWidth: 0,
  marginLeft: 70,
  lineHeight: "88px",
  fontSize: 14,
  fontWeight: 600,
  borderBottom: "none",
  background: "transparent",
};

function getActiveNavKey(pathname: string): string | undefined {
  return NAV_ITEMS.find(
    ({ key }) => pathname === key || pathname.startsWith(`${key}/`),
  )?.key;
}

function NavBar() {
  const { token } = theme.useToken();
  const { pathname } = useLocation();
  const activeKey = getActiveNavKey(pathname);

  return (
    <Layout.Header
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        height: 88,
        paddingInline: 40,
        background: token.colorBgContainer,
        borderBottom: `1px solid ${token.colorBorderSecondary}`,
        lineHeight: "inherit",
      }}
    >
      <img src={mortarboardLogo} alt="" width={32} height={32} />
      <span
        style={{ color: token.colorPrimary, fontSize: 18, fontWeight: 800 }}
      >
        School Portal
      </span>
      <ConfigProvider
        theme={{
          components: {
            Menu: {
              itemColor: token.colorPrimary,
              itemHoverColor: token.colorPrimaryHover,
              horizontalItemSelectedColor: token.colorPrimary,
              activeBarHeight: 3,
              itemPaddingInline: 0,
            },
          },
        }}
      >
        <Menu
          mode="horizontal"
          selectedKeys={activeKey ? [activeKey] : []}
          items={NAV_ITEMS.map(({ key, label }) => ({
            key,
            label: (
              <Link to={key} style={linkStyle}>
                {label}
              </Link>
            ),
          }))}
          style={menuStyle}
        />
      </ConfigProvider>
    </Layout.Header>
  );
}

export default NavBar;
