import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { DashboardHeader } from "@/components/dashboard/header"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()
  
  if (!session?.user) {
    redirect("/auth/login")
  }

  return (
    <SidebarProvider>
      <DashboardSidebar user={session.user} />
      <SidebarInset className="bg-background">
        <DashboardHeader user={session.user} />
        <main className="flex-1 px-4 pb-6 pt-4 md:px-6 md:pb-8 md:pt-5">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
