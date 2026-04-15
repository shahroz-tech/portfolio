import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import Message from "@/models/Message";
import AdminLogoutButton from "@/components/AdminLogoutButton";

export const dynamic = "force-dynamic";

async function getMessages() {
  await dbConnect();
  return Message.find({}).sort({ createdAt: -1 }).lean();
}

function formatDate(value) {
  try {
    return new Date(value).toLocaleString();
  } catch {
    return "";
  }
}

export default async function MessagesPage() {
  const session = cookies().get("admin_session")?.value;
  if (!verifyToken(session)) {
    redirect("/secret-portal/login");
  }

  const messages = await getMessages();

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold">Inbox Messages</h1>
            <p className="text-white/50 text-sm mt-1">
              Total messages: {messages.length}
            </p>
          </div>
          <AdminLogoutButton />
        </div>

        {messages.length === 0 ? (
          <div className="border border-white/10 bg-white/[0.02] rounded-xl p-6 text-white/70">
            No messages yet.
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <article
                key={String(msg._id)}
                className="border border-white/10 bg-white/[0.02] rounded-xl p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <p className="text-lg font-medium">{msg.name}</p>
                  <p className="text-xs text-white/50">{formatDate(msg.createdAt)}</p>
                </div>
                <p className="text-sm text-purple-300 mb-3">{msg.email}</p>
                <p className="text-white/80 whitespace-pre-wrap leading-relaxed">{msg.message}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
