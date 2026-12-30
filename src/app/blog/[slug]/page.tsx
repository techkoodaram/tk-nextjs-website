import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { PortableText, type PortableTextComponents } from '@portabletext/react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { getPostBySlug, getAllPosts, urlFor } from '@/lib/blog';
import BlogShare from '@/components/BlogShare';

const portableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => (
      <span className="relative my-8 block w-full overflow-hidden rounded-lg shadow-lg">
        <Image
          src={urlFor(value).width(1200).url()}
          alt={value.alt || ''}
          width={1200}
          height={0}
          className="h-auto w-full"
          sizes="(max-width: 768px) 100vw, 768px"
        />
      </span>
    ),
    codeBlock: ({ value }) => (
      <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-sm">
        <code>{value.code}</code>
      </pre>
    ),
  },
};

export const dynamicParams = true;

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  try {
    const post = await getPostBySlug(params.slug);
    if (!post) throw new Error('Post not found');
    return {
      title: `${post.title} | techKoodaram`,
      description: post.description,
      alternates: {
        canonical: `/blog/${params.slug}`,
      },
      openGraph: {
        title: post.title,
        description: post.description,
        type: 'article',
        authors: [post.author],
        publishedTime: post.date,
      },
    };
  } catch (error) {
    return {
      title: 'Post Not Found',
    };
  }
}

export default async function BlogPost({ params }: PageProps) {
  try {
    const post = await getPostBySlug(params.slug);
    if (!post) {
      notFound();
    }

    return (
      <article className="container mx-auto px-4 pt-32 md:px-5 md:pt-32 pb-24 w-full max-w-[720px]">
        {/* Blog Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: post.title,
              description: post.description,
              image: post.coverImage || "https://techkoodaram.in/og-image.png",
              datePublished: post.date,
              author: {
                "@type": "Person",
                name: post.author,
                url: post.authorUrl || "https://techkoodaram.in",
              },
              publisher: {
                "@type": "Organization",
                name: "techKoodaram",
                logo: {
                  "@type": "ImageObject",
                  url: "https://techkoodaram.in/logo.png",
                },
              },
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": `https://techkoodaram.in/blog/${params.slug}`,
              },
            }),
          }}
        />
        <div className="mb-6">
          <Link href="/blog" className="text-xs sm:text-sm text-primary hover:underline mb-3 inline-flex items-center gap-1 font-medium">
            &larr; Back to Blog
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold mb-3 tracking-tight leading-snug text-foreground">{post.title}</h1>
          <div className="text-xs sm:text-sm text-muted-foreground mb-6 border-b pb-3">
            {new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              timeZone: 'UTC',
            })} by {post.authorUrl ? (
              <a
                href={post.authorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                {post.author}
              </a>
            ) : (
              post.author
            )}
          </div>
        </div>

        {post.coverImage ? (
          <div className="relative w-full overflow-hidden rounded-lg my-10 shadow-lg">
            <Image
              src={post.coverImage}
              alt={post.title}
              width={720}
              height={0}
              className="w-full h-auto"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
        ) : null}

        {post.youtubeId ? (
          <div className="mb-10">
            <div className="relative w-full aspect-video overflow-hidden rounded-lg shadow-lg">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube.com/embed/${post.youtubeId}`}
                title={post.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        ) : null}

        <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none prose-headings:font-bold prose-headings:text-primary prose-headings:tracking-tight prose-h1:text-xl sm:prose-h1:text-2xl prose-h2:text-lg sm:prose-h2:text-xl prose-h3:text-base sm:prose-h3:text-lg prose-p:leading-relaxed prose-a:text-primary prose-img:rounded-lg">
          {post.body && Array.isArray(post.body) ? (
            <PortableText value={post.body} components={portableTextComponents} />
          ) : post.content ? (
            <MDXRemote
              source={post.content}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                },
              }}
            />
          ) : null}
          <div className="my-10 border-t pt-8">
            <BlogShare title={post.title} slug={post.slug} />
          </div>
        </div>
      </article>
    );
  } catch (error) {
    console.error('Error rendering blog post:', error);
    notFound();
  }
}
