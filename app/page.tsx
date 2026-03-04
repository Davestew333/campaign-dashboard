import Link from "next/link";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function Home() {
  const campaigns = await prisma.campaign.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>Campaign Dashboard</h1>
      <p>Agent view – manual updates enabled.</p>

      <div style={{ marginTop: "30px", marginBottom: "30px" }}>
      <a href="/new">  
        <button style={{ padding: "10px 20px" }}>
          Create New Campaign
        </button>
      </a>  
      </div>

      <h2>Existing Campaigns</h2>

      {campaigns.length === 0 && <p>No campaigns yet.</p>}

      <ul>
  {campaigns.map((c) => (
    <li key={c.id}>
      <Link href={`/campaign/${c.id}`}>
        {c.address} - {c.status}
      </Link>
    </li>
  ))}
</ul>
    </main>
  );
}