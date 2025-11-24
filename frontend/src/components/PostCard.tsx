// src/components/PostCard.tsx
import Link from 'next/link';
import OptimizedImage from './OptimizedImage';
import { format } from 'date-fns';

interface Post {
  id: string;
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  featuredImage?: {
    node: {
      sourceUrl: string;
      altText: string;
    };
  };
  author: {
    node: {
      name: string;
    };
  };
  categories: {
    nodes: {
      name: string;
    }[];
  };
}

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="group cursor-pointer">
      <Link href={`/${post.slug}`}>
        <div className="grid md:grid-cols-3 gap-6 mb-8 hover:bg-gray-50 dark:hover:bg-gray-900 -mx-4 px-4 py-6 rounded-lg transition-all">
          {post.featuredImage && (
            <div className="md:col-span-1">
              <OptimizedImage
                src={post.featuredImage.node.sourceUrl}
                alt={post.featuredImage.node.altText || post.title}
                className="aspect-video md:aspect-square"
              />
            </div>
          )}

          <div className={post.featuredImage ? "md:col-span-2" : "md:col-span-3"}>
            <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
              {post.categories.nodes.slice(0, 2).map(cat => (
                <span key={cat.name} className="font-medium text-accent uppercase tracking-wider">
                  {cat.name}
                </span>
              ))}
              <span>•</span>
              <time>{format(new Date(post.date), 'MMM d, yyyy')}</time>
            </div>

            <h2 className="text-2xl md:text-3xl font-heading mb-4 group-hover:text-accent transition-colors line-clamp-3">
              {post.title}
            </h2>

            <p 
              className="text-lg text-gray-700 dark:text-gray-300 line-clamp-3 mb-4"
              dangerouslySetInnerHTML={{ __html: post.excerpt }}
            />

            <div className="flex items-center gap>>,
              <span className="text-sm font-medium">By {post.author.node.name}</span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}