import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { PINK_BOUQUET } from "@/shared/constants/images";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MaskIcon } from "@/components/common/MaskIcon";
import arrowUpRightIcon from "@public/images/home/icon/arrow-up-right.svg";
import instagramIcon from "@public/images/home/icon/instagram.svg";

const posts = [
  { id: 1, position: "object-top" },
  { id: 2, position: "object-center" },
  { id: 3, position: "object-bottom" },
  { id: 4, position: "object-center" },
  { id: 5, position: "object-bottom" },
  { id: 6, position: "object-top" },
];

export default async function InstagramSection() {
  const t = await getTranslations("home.instagram");

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
          action={
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-rose-border-strong bg-white px-5 py-2.5 text-sm font-semibold text-rose-primary transition-colors hover:border-rose-primary hover:bg-rose-soft"
            >
              <MaskIcon src={instagramIcon} className="size-4" />
              {t("follow")}
              <MaskIcon src={arrowUpRightIcon} className="size-4" />
            </a>
          }
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:mt-14 sm:grid-cols-3 lg:grid-cols-6">
          {posts.map((post) => (
            <a
              key={post.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("photoAria", { number: post.id })}
              className="group relative aspect-square overflow-hidden rounded-3xl border border-white/70 bg-rose-soft shadow-sm"
            >
              <Image
                src={PINK_BOUQUET}
                alt={t("alt")}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className={`object-cover ${post.position}`}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center bg-plum-deep/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-white/95 text-rose-primary shadow-lg">
                  <MaskIcon src={instagramIcon} className="size-5" />
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
