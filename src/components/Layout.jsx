import { Outlet } from "react-router-dom";
import ErrorBoundary from "./ErrorBoundary";
import GlobalAlertPanel from "./GlobalAlertPanel";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const Layout = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-transparent text-slate-800">
      <Sidebar />
      <div className="flex h-full flex-1 flex-col overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto px-4 pb-6 pt-4 md:px-6">
          <ErrorBoundary>
            <div className="mb-4">
              <GlobalAlertPanel />
            </div>
            <Outlet />
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
};

export default Layout;
