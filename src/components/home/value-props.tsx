import { Award, Truck, Users, Wrench } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    icon: Award,
    title: "Premium Quality",
    description: "Every product meets international standards with rigorous quality testing and premium materials.",
  },
  {
    icon: Wrench,
    title: "Expert Engineering",
    description: "Precision-crafted designs with water-saving technology and long-lasting performance.",
  },
  {
    icon: Users,
    title: "B2B Partnerships",
    description: "Dedicated support for distributors, contractors, and large-scale commercial projects.",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    description: "Efficient logistics and packaging to ensure products arrive safely and on schedule.",
  },
];

export function ValueProps() {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Why Choose Sagulware</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            We combine design excellence with dependable manufacturing to deliver sanitary ware you can trust.
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((item) => (
            <Card key={item.title} className="border-none bg-muted/50 shadow-none">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <item.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
