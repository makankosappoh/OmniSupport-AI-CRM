import Sidebar from "@/components/dashboard/sidebar";
import { cookies } from "next/headers";

export const metadata = {
    title: "OmniSupport AI - Dashboard",
    description: "Instantly resolve customer questions with an assistant completely based on your data.",
};

export default async function DashboardLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    const cookieStore = await cookies();
    const metadataCookie = cookieStore.get("metadata");

    return (
        <div className="dashboard-shell relative flex min-h-screen font-sans antialiased text-zinc-100 selection:bg-indigo-500/30">
            {/* Static glow circles (no animation, no blur filter = smooth) */}
            <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
                <div className="absolute -top-40 left-1/4 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.28),transparent_70%)]" />
                <div className="absolute top-1/2 -right-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.18),transparent_70%)]" />
                <div className="absolute -bottom-52 left-1/3 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.17),transparent_70%)]" />
                <div className="grid-fade absolute inset-0" />
            </div>

            {metadataCookie?.value ? (
                <>
                    <Sidebar />
                    <div className="relative z-10 flex min-h-screen flex-1 flex-col md:ml-64">
                        <main className="flex-1">{children}</main>
                    </div>
                </>
            ) : (
                <div className="relative z-10 w-full">{children}</div>
            )}
        </div>
    );
}