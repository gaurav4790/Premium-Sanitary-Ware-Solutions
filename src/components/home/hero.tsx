import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-primary to-slate-800 text-white">
      <div className="absolute inset-0 opacity-20">
        <Image
          src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80"
          alt=""
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="container relative mx-auto px-4 py-20 md:px-6 md:py-28 lg:py-32">
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm backdrop-blur">
            <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
            Trusted by 500+ commercial projects
          </div>
          <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Premium Sanitary Ware Solutions
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-200 md:text-xl">
            Elevate every bathroom with Sagulware&apos;s expertly crafted toilets, basins, faucets, and accessories — designed for durability, elegance, and water efficiency.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
              <Link href="/products">
                Browse Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
              <Link href="/contact">Get a Quote</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
