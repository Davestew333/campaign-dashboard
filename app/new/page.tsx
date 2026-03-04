export const runtime = "nodejs"
import { prisma } from "@/prisma/lib/prisma"
import { redirect } from "next/navigation"

async function createCampaign(formData: FormData) {
  "use server"

  const title = formData.get("title") as string
  const address = formData.get("address") as string

  await prisma.campaign.create({
    data: {
      title,
      address,
    },
  })

  redirect("/")
}

export default function NewCampaignPage() {
  return (
    <div>
      <h1>Create New Campaign</h1>
      <form action={createCampaign}>
  <div>
    <label>Title</label>
    <input name="title" required />
  </div>

  <div>
    <label>Address</label>
    <input name="address" required />
  </div>

  <button type="submit">Create Campaign</button>
</form>
    </div>
  )
}