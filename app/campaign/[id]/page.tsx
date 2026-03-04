import { prisma } from "@/prisma/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function CampaignPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params

if (!id) {
  return <div>Missing campaign id</div>
}

const campaign = await prisma.campaign.findUnique({
  where: { id },
})

  if (!campaign) return notFound();

  return (
  <div style={{ padding: 24 }}>
    <Link href="/">← Back to dashboard</Link>

    <h1>Campaign</h1>

      <p>
        <strong>Title:</strong> {campaign.title}
      </p>

      <p>
        <strong>Address:</strong> {campaign.address}
      </p>

      <p>
        <strong>Status:</strong> {campaign.status}
      </p>
      <h2 style={{ marginTop: 40 }}>Campaign Updates</h2>

<p>No updates yet.</p>
    </div>
  );
}