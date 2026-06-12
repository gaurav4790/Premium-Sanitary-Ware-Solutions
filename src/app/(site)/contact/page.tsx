import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Sagulware for product inquiries, bulk orders, and project consultations. We respond within 1-2 business days.",
  path: "/contact",
});

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    content: "Industrial Zone, Building 12, Suite 400\nBusiness District",
  },
  {
    icon: Phone,
    title: "Phone",
    content: "+1 (234) 567-890",
    href: "tel:+1234567890",
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@sagulware.com",
    href: "mailto:info@sagulware.com",
  },
  {
    icon: Clock,
    title: "Business Hours",
    content: "Mon - Fri: 9:00 AM - 6:00 PM\nSat: 10:00 AM - 2:00 PM",
  },
];

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-10 md:px-6 md:py-14">
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-bold md:text-4xl">Contact Us</h1>
        <p className="mt-4 text-muted-foreground">
          Have a question about our products or need a quote for your project? Fill out the form below and our team will be in touch.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          {contactInfo.map((item) => (
            <Card key={item.title}>
              <CardContent className="flex gap-4 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-semibold">{item.title}</h2>
                  {item.href ? (
                    <a href={item.href} className="mt-1 block text-sm text-muted-foreground hover:text-primary">
                      {item.content}
                    </a>
                  ) : (
                    <p className="mt-1 whitespace-pre-line text-sm text-muted-foreground">{item.content}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="overflow-hidden">
            <div className="flex h-48 items-center justify-center bg-muted text-sm text-muted-foreground">
              Map placeholder — embed Google Maps here
            </div>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-display text-xl">Send an Inquiry</CardTitle>
            <p className="text-sm text-muted-foreground">
              All fields marked with * are required.
            </p>
          </CardHeader>
          <CardContent>
            <InquiryForm type="contact" submitLabel="Send Message" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
