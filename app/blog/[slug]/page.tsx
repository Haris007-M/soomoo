import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import JsonLd from "../../components/JsonLd";
import PostCard, { postMeta } from "../../components/PostCard";
import ProductCard from "../../components/ProductCard";
import { SectionHead } from "../../components/Sections";
import { POSTS, getPost, postImage } from "../../lib/blog";
import { getProduct, type Product } from "../../lib/products";
import { SITE_NAME, SITE_URL, KEYWORDS } from "../../lib/site";
import { pageMeta } from "../../lib/seo";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return { title: "Not found" };
  return {
    ...pageMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}`, keywords: [...KEYWORDS.blog, p.tag.toLowerCase()], type: "article", image: postImage(p) }),
  };
}

// The page shell renders instantly; the article streams in (keeps navigations instant).
export default function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <div className="page-in mx-auto w-full max-w-[1400px] px-4 pt-[110px] md:px-8">
      <Suspense fallback={<div className="h-[60svh]" aria-hidden="true" />}>
        <Article params={params} />
      </Suspense>
    </div>
  );
}

async function Article({ params }: { params: PageProps<"/blog/[slug]">["params"] }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const shop = post.shop.map((s) => getProduct(s)).filter((p): p is Product => !!p);
  const more = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.description,
        image: postImage(post),
        datePublished: post.date,
        author: { "@type": "Organization", name: SITE_NAME },
        publisher: { "@type": "Organization", name: SITE_NAME },
        mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_URL}/blog/${post.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <nav aria-label="Breadcrumb" className="mb-[18px] text-sm text-muted">
        <Link href="/blog">← Blog</Link>
      </nav>

      <header className="mx-auto max-w-[760px]">
        <span className="text-[0.82rem] text-muted">{postMeta(post)}</span>
        <h1 className="mb-4 mt-2.5 font-serif text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.95] tracking-[-0.02em]">{post.title}</h1>
        <p className="mb-7 text-[1.15rem] text-muted">{post.description}</p>
      </header>

      <div className="relative mx-auto mb-9 aspect-video max-w-[1100px] overflow-hidden rounded-[2rem] bg-sand">
        <Image src={postImage(post)} alt={post.title} fill preload sizes="(min-width: 1100px) 1100px, 100vw" className="object-cover object-top" />
      </div>

      <article className="doc mx-auto max-w-[760px]">
        {post.body.map(([heading, ...paras]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            {paras.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </section>
        ))}
      </article>

      <section className="pt-[clamp(48px,6vw,96px)]" aria-label="Shop the story">
        <SectionHead title="Shop the story" href="/shop" link="Shop all" />
        <div className="grid grid-cols-2 gap-x-3 gap-y-7 lg:grid-cols-4">
          {shop.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="pt-[clamp(48px,6vw,96px)]" aria-label="More from the blog">
        <SectionHead title="More from the blog" href="/blog" link="All posts" />
        <div className="grid gap-x-3 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
          {more.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </>
  );
}
