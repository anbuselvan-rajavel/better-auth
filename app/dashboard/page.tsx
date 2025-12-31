import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    if (!session) {
        redirect("/sign-in");
    }

    return (
        <div className="p-8 min-h-screen bg-gray-50 flex items-center flex-col">
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
            <p>Welcome, {session.user.name || session.user.email}!</p>            
        </div>
    );
}