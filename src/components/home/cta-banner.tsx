import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="rounded-2xl bg-gradient-to-r from-primary to-accent px-8 py-12 text-center text-white md:px-16 md:py-16">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Ready to Upgrade Your Bathroom Project?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/90">
            Contact our team for product catalogs, bulk pricing, and personalized recommendations for your next project.
          </p>
          <Button asChild size="lg" className="mt-8 bg-white text-primary hover:bg-white/90">
            <Link href="/contact">Request a Quote</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
