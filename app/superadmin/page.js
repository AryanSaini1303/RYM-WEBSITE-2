import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getSuperadminSession } from "../lib/superadminAuth";
import { listEnquiries } from "../lib/enquiriesStore";
import {
  getFromAddress,
  getReceiverAddress,
  isMailerConfigured,
} from "../lib/mailer";
import SuperadminDashboard from "./SuperadminDashboard";

export const metadata = {
  title: "Superadmin Console | RYM Grenergy",
  robots: { index: false, follow: false },
};

export default function SuperadminPage() {
  return (
    <Suspense fallback={<SuperadminLoading />}>
      <SuperadminGate />
    </Suspense>
  );
}

async function SuperadminGate() {
  await connection();
  const session = await getSuperadminSession();
  if (!session) {
    redirect("/superadmin/login");
  }

  const enquiries = await listEnquiries();

  return (
    <SuperadminDashboard
      adminEmail={session.email}
      initialEnquiries={enquiries}
      mailConfig={{
        configured: isMailerConfigured(),
        fromAddress: getFromAddress(),
        receiverAddress: getReceiverAddress(),
      }}
    />
  );
}

function SuperadminLoading() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#071224] font-mono text-xs text-[#00CBA7]">
      VERIFYING SUPERADMIN SESSION...
    </main>
  );
}
