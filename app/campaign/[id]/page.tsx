import { prisma } from "@/prisma/lib/prisma";
import { notFound } from "next/navigation";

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
    </div>
  );
}