"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function AdminSignOutButton() {
  const router = useRouter();

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={handleSignOut}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-dashed border-neutral-400 hover:border-neutral-950 text-neutral-700 hover:text-neutral-950 transition-colors"
    >
      <LogOut className="w-3.5 h-3.5" />
      Đăng xuất
    </button>
  );
}
