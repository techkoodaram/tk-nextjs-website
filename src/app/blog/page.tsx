import Link from 'next/link';
import Image from 'next/image';
import { getAllPosts } from '@/lib/blog';

export const metadata = {
    title: 'Blog | techKoodaram',
    description: 'Updates, tutorials, and stories from the techKoodaram community.',
    alternates: {
        canonical: '/blog',
    },
};

export default async function BlogIndex() {
    const posts = await getAllPosts();

    return (
        <div className="container mx-auto px-4 py-10 max-w-4xl">
            <div className="py-8 mt-2">
                <h1 className="text-2xl sm:text-3xl font-bold mb-6 tracking-tight text-foreground">
                    techKoodaram Blog
                </h1>
                <div className="grid gap-5 sm:gap-6">
                    {posts.map((post) => (
                        <article key={post.slug} className="border border-border/70 p-4 sm:p-5 rounded-xl shadow-sm hover:shadow-md hover:border-accent/40 transition-all bg-card overflow-hidden">
                            <Link href={`/blog/${post.slug}`} className="group flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
                                {post.coverImage && (
                                    <div className="relative w-full sm:w-48 md:w-56 aspect-[16/10] sm:h-36 rounded-lg overflow-hidden shrink-0 bg-muted/40">
                                        <Image
                                            src={post.coverImage}
                                            alt={post.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                                            sizes="(max-width: 640px) 100vw, 224px"
                                        />
                                    </div>
                                )}
                                <div className="flex-1 min-w-0">
                                    <h2 className="text-base sm:text-lg font-bold mb-1.5 leading-snug text-foreground group-hover:text-primary transition-colors">
                                        {post.title}
                                    </h2>
                                    <div className="text-muted-foreground text-xs mb-2">
                                        {new Date(post.date).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                            timeZone: 'UTC',
                                        })} by {post.author}
                                    </div>
                                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                                        {post.description}
                                    </p>
                                </div>
                            </Link>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
}
