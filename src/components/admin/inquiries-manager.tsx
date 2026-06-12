"use client";

import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { markInquiryRead } from "@/lib/admin-actions";

type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: Date;
  product: { name: string } | null;
};

export function InquiriesManager({ inquiries }: { inquiries: Inquiry[] }) {
  const router = useRouter();

  async function handleMarkRead(id: string) {
    await markInquiryRead(id);
    router.refresh();
  }

  if (inquiries.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          No inquiries received yet.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Status</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inquiries.map((inquiry) => (
              <TableRow key={inquiry.id} className={!inquiry.isRead ? "bg-blue-50/50" : ""}>
                <TableCell className="whitespace-nowrap text-sm">
                  {new Date(inquiry.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell className="font-medium">{inquiry.name}</TableCell>
                <TableCell>{inquiry.email}</TableCell>
                <TableCell className="capitalize">{inquiry.type}</TableCell>
                <TableCell>{inquiry.product?.name || "—"}</TableCell>
                <TableCell className="max-w-xs truncate">{inquiry.message}</TableCell>
                <TableCell>
                  <Badge variant={inquiry.isRead ? "secondary" : "accent"}>
                    {inquiry.isRead ? "Read" : "New"}
                  </Badge>
                </TableCell>
                <TableCell>
                  {!inquiry.isRead && (
                    <Button variant="ghost" size="sm" onClick={() => handleMarkRead(inquiry.id)}>
                      Mark Read
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
