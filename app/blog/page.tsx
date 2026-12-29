import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHead } from "../components/Doc";
import PostCard, { postMeta } from "../components/PostCard";
import { POSTS, postImage } from "../lib/blog";
import { KEYWORDS } from "../lib/site";
import { pageMeta } from "../lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Blog",
  description: "Guides and care tips from soomoo: choosing a winter coat, wool vs puffer, heavyweight hoodies and more.",
  path: "/blog",
  keywords: KEYWORDS.blog,
});

export default function BlogPage() {
  const [first, ...rest] = POSTS;
  return (
    <div className="page-in mx-auto w-full max-w-[1400px] px-4 pt-[110px] md:px-8">
      <PageHead title="Blog" sub="Guides, care and notes from the studio." />

      <Link href={`/blog/${first.slug}`} className="reveal group grid gap-3 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="relative min-h-[300px] overflow-hidden rounded-[1.75rem] bg-sand lg:min-h-[440px]">
          <Image
            src={postImage(first)}
            alt={first.title}
            fill
            preload
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover object-top transition-transform duration-[800ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.035]"
          />
        </div>
        <div className="flex flex-col justify-end gap-3.5 rounded-[1.75rem] border border-line bg-white/60 p-[clamp(22px,3vw,40px)]">
          <span className="text-[0.82rem] text-muted">{postMeta(first)}</span>
          <h2 className="font-serif text-[clamp(2.2rem,3.6vw,3.4rem)] leading-none">{first.title}</h2>
          <p className="text-muted">{first.description}</p>
          <span className="inline-flex h-[52px] items-center gap-3 self-start rounded-full bg-ink px-[26px] text-[0.95rem] text-white">
            Read <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>

      <section className="pt-[clamp(48px,6vw,96px)]" aria-label="More posts">
        <div className="grid gap-x-3 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
