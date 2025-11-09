import AppPanel from "@/components/navigation/AppPanel";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="App__dashboard-layout">
      <div className="App__dashboard-layout__panel">
        <AppPanel />
      </div>
      <div className="App__dashboard-layout__content">{children}</div>
    </div>
  );
};

export default DashboardLayout;
