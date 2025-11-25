// src/app/page.tsx
import Header from "@/components/Header";
import PostCard from "@/components/PostCard";
import { gqlClient } from "@/lib/apollo";
import { GET_POSTS } from "@/lib/queries";
import InfiniteScroll from "@/components/InfiniteScroll";

export const revalidate = 60; // ISR every 60s

export async function generateMetadata() {
  return {
    title: "The Daily – Latest News",
    description: "Breaking news and in-depth stories from around the world.",
    openGraph: {
      title: "The Daily",
      description: "Breaking news and in-depth stories",
      type: "website",
      images: ["/og-image.jpg"],
    },
  };
}

export default async function HomePage() {
  const { posts } = await gqlClient.request(GET_POSTS, { first: 12 });

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <section className="mb-16">
          <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tighter text-center mb-4">
            THE DAILY
          </h1>
          <p className="text-xl md:text-2xl text-center text-gray-600 dark:text-gray-400 font-serif italic">
            All the news that's fit to print — and more.
          </p>
        </section>

        {/* Posts Grid (UPDATED) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {posts.nodes.map((post: any) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

        {/* Infinite Scroll Component */}
        <InfiniteScroll initialCursor={posts.pageInfo.endCursor} />
      </main>
    </>
  );
}
