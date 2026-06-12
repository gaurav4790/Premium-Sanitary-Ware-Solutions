import { InquiriesManager } from "@/components/admin/inquiries-manager";
import { prisma } from "@/lib/prisma";

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
    include: { product: { select: { name: true } } },
  });

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Inquiries</h1>
      <p className="mt-1 text-muted-foreground">View and manage customer inquiries</p>
      <div className="mt-8">
        <InquiriesManager inquiries={inquiries} />
      </div>
    </div>
  );
}
