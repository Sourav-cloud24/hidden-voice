import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import { QueryProvider } from "../providers/QueryProvider";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/sign-in");
  }
  return (
    <html lang="en">
      <body>
        <Navbar />
        <QueryProvider>

        {children}
        </QueryProvider>
        {/* <Providers>{children}</Providers> */}
      </body>
    </html>
  );
}
