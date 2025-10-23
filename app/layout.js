"use client";
import "./global.css";
import "./custom.scss";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { AuthProvider } from "./authContext"; // Import your context

const DynamicFooter = dynamic(() => import("./components/footer"), { ssr: false });
const DynamicHeader = dynamic(() => import("./components/header"), { ssr: false });

export default function RootLayout({ children }) {
  const path = usePathname();
  const isDynamicRoute = (path) => {
    const dynamicRoutes = [];
    return dynamicRoutes.some((route) => path.startsWith(route));
  };
  const routesToHideHeader = [
    "/admin/login",
    "/admin/twostep",
    "/admin/forgetpassword",
    "/admin/newpassword",
  ];
  const routesToHideFooter = [
    "/admin/login",
    "/admin/twostep",
    "/admin/forgetpassword",
    "/admin/newpassword",
  ];
  const shouldHideHeader =
    routesToHideHeader.includes(path) || isDynamicRoute(path);
  const shouldHideFooter =
    routesToHideFooter.includes(path) || isDynamicRoute(path);

  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {!shouldHideHeader && <DynamicHeader />}
          <div style={{ minHeight: "586px" }}>{children}</div>
          {!shouldHideFooter && <DynamicFooter />}
        </AuthProvider>
      </body>
    </html>
  );
}
