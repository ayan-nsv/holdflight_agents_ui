import { Sidebar } from "@/components/Sidebar";
import { AuthGuard } from "@/components/AuthGuard";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <div className="app">
        <Sidebar />
        <main className="main">{children}</main>
      </div>
    </AuthGuard>
  );
}
