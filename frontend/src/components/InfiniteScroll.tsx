// src/components/InfiniteScroll.tsx
"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { gqlClient } from "@/lib/apollo";
import { GET_POSTS } from "@/lib/queries";
import PostCard from "./PostCard";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

export default function InfiniteScroll({
  initialCursor,
}: {
  initialCursor: string | null;
}) {
  const { ref, inView } = useInView();

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isError } =
    useInfiniteQuery({
      queryKey: ["posts"],
      queryFn: async ({ pageParam = initialCursor }) => {
        const { posts } = await gqlClient.request(GET_POSTS, {
          first: 12,
          after: pageParam,
        });
        return posts;
      },
      getNextPageParam: (lastPage) =>
        lastPage.pageInfo.hasNextPage ? lastPage.pageInfo.endCursor : undefined,
      initialData: undefined,
    });

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (isError)
    return (
      <p className="text-center py-10 text-red-600">
        Failed to load more posts.
      </p>
    );

  return (
    <>
      {data?.pages.map((page) =>
        page.nodes.map((post: any) => <PostCard key={post.id} post={post} />)
      )}

      <div ref={ref} className="col-span-full py-10 text-center">
        {isFetchingNextPage ? (
          <p className="text-gray-500">Loading more...</p>
        ) : hasNextPage ? (
          <p className="text-gray-400 text-sm">Scroll for more</p>
        ) : (
          <p className="text-gray-500">You've reached the end.</p>
        )}
      </div>
    </>
  );
}
