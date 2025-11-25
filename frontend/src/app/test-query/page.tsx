import { gqlClient } from '@/lib/apollo';
import { GET_POSTS } from '@/lib/queries';

export default async function TestConnection() {
  try {
    const data = await gqlClient.request(GET_POSTS, { first: 3 });
    
    return (
      <div className="p-10 font-mono text-green-600">
        <h1 className="text-4xl mb-8">✅ CONNECTION SUCCESSFUL!</h1>
        <pre className="bg-black text-green-400 p-6 rounded overflow-x-auto">
          {JSON.stringify(data.posts.nodes, null, 2)}
        </pre>
      </div>
    );
  } catch (error: any) {
    return (
      <div className="p-10 font-mono text-red-600">
        <h1 className="text-4xl mb-8">❌ CONNECTION FAILED</h1>
        <pre className="bg-black text-red-400 p-6 rounded">
          {error.message}
        </pre>
      </div>
    );
  }
}
