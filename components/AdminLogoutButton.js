"use client";

import { useRouter } from "next/navigation";

export default function AdminLogoutButton() {
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/secret-portal/login");
    router.refresh();
  };

  return (
    <button
      onClick={logout}
      className="text-sm px-4 py-2 rounded-lg border border-white/15 text-white/80 hover:border-white/30 hover:text-white transition-colors"
    >
      Logout
    </button>
  );
}
