import Image from "next/image";
import Link from "next/link";
import { formatDate, postImage, type Post } from "../lib/blog";

export const postMeta = (p: Post) => `${p.tag} · ${formatDate(p.date)} · ${p.read} min read`;

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="reveal group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand">
        <Image
          src={postImage(post)}
          alt={post.title}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
          className="object-cover object-top transition-transform duration-[800ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.035]"
        />
      </div>
      <span className="mx-1 mt-3 block text-[0.82rem] text-muted">{postMeta(post)}</span>
      <h3 className="mx-1 mb-1.5 mt-2 font-serif text-[1.7rem] leading-[1.05]">{post.title}</h3>
      <p className="mx-1 text-[0.9rem] text-muted">{post.description}</p>
    </Link>
  );
}
