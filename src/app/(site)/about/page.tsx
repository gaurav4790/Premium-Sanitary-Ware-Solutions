import Image from "next/image";
import { Award, Globe, Target, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn about Sagulware's mission to deliver premium sanitary ware solutions with quality craftsmanship and customer-focused service.",
  path: "/about",
});

const milestones = [
  { year: "2010", event: "Sagulware founded with a focus on premium bathroom solutions" },
  { year: "2015", event: "Expanded product line to 30+ categories and entered international markets" },
  { year: "2020", event: "Achieved ISO quality certification and launched water-saving product range" },
  { year: "2025", event: "Serving 500+ commercial projects across 30+ countries" },
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-muted/50 py-14 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h1 className="font-display text-3xl font-bold md:text-4xl lg:text-5xl">About Sagulware</h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                For over 15 years, Sagulware has been at the forefront of sanitary ware innovation — delivering products that combine elegant design, water efficiency, and lasting durability for homes, hotels, and commercial spaces.
              </p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80"
                alt="Modern bathroom interior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="border-none bg-muted/50 shadow-none">
              <CardContent className="p-6">
                <Target className="h-8 w-8 text-primary" aria-hidden="true" />
                <h2 className="mt-4 font-display text-xl font-semibold">Our Mission</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  To provide world-class sanitary ware that enhances everyday living while promoting sustainable water use and exceptional craftsmanship.
                </p>
              </CardContent>
            </Card>
            <Card className="border-none bg-muted/50 shadow-none">
              <CardContent className="p-6">
                <Award className="h-8 w-8 text-primary" aria-hidden="true" />
                <h2 className="mt-4 font-display text-xl font-semibold">Quality Standards</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Every product undergoes rigorous testing for durability, finish quality, and water efficiency before reaching our customers.
                </p>
              </CardContent>
            </Card>
            <Card className="border-none bg-muted/50 shadow-none">
              <CardContent className="p-6">
                <Globe className="h-8 w-8 text-primary" aria-hidden="true" />
                <h2 className="mt-4 font-display text-xl font-semibold">Global Reach</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  From residential renovations to large hospitality projects, Sagulware products are trusted by professionals worldwide.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-primary py-14 text-primary-foreground md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3">
            <Users className="h-8 w-8" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold md:text-3xl">Our Journey</h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m) => (
              <div key={m.year} className="rounded-xl bg-white/10 p-6 backdrop-blur">
                <p className="font-display text-2xl font-bold text-accent">{m.year}</p>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/90">{m.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
