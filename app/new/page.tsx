import { PrismaClient } from "@prisma/client"
import { redirect } from "next/navigation"

const prisma = new PrismaClient()

export default async function NewCampaignPage() {
  await prisma.campaign.create({
    data: {
      title: "New Campaign",
      address: "123 Example Street",
    },
  })

  redirect("/")
}