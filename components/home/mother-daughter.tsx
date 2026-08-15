import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import Image from "next/image";
import Link from "next/link";

export function MotherDaughter() {
  return (
    <section className="grid lg:grid-cols-2">
      <div className="relative min-h-[420px] lg:min-h-[640px]">
        <Image
          src="/images/editorial/mother-daughter.jpg"
          alt="Adult and kids Malaysian makhana in dusty rose"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col justify-center bg-surface px-6 py-16 md:px-16">
        <p className="eyebrow">Malaysian Makhana</p>
        <h2 className="mt-4 max-w-md font-serif text-4xl font-medium leading-tight md:text-5xl">
          Adults and kids
        </h2>
        <p className="mt-5 max-w-md text-sm leading-7 text-muted md:text-base">
          Malaysian makhana as listed in the Zia catalog — adults 20–60 yrs and kids 3–18 yrs.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/makhana" className={cn(buttonVariants())}>
            View makhana
          </Link>
          <Link href="/lookbook" className={cn(buttonVariants({ variant: "secondary" }))}>
            Full lookbook
          </Link>
        </div>
      </div>
    </section>
  );
}
