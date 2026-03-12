"use client";
import { User } from "next-auth";
import { useSession, signOut } from "next-auth/react";

const Navbar = () => {
  const { data: session } = useSession();
  const user: User = session?.user as User;
  const handleLogout = async () => {
    await signOut({ callbackUrl: "/sign-in" });
  };
  return (
    <div>
      <nav className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
        <div className="flex items-center justify-between px-10 py-3 mx-auto">
          {/* Logo */}
          <div className="text-xl font-bold tracking-tight text-gray-900">
            My App
          </div>

          <div className="flex items-center gap-3">
            {/* User Avatar */}
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-900 text-white text-sm font-semibold ring-2 ring-gray-200 ring-offset-1">
              {user?.username ? user.username.charAt(0).toUpperCase() : "U"}
            </div>

            {/* Auth Button */}
            {session ? (
              <button
                onClick={handleLogout}
                className="px-4 py-1.5 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors duration-150"
              >
                Logout
              </button>
            ) : (
              <button className="px-4 py-1.5 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-700 transition-colors duration-150">
                Login
              </button>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
