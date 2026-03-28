type Post = {
    id: number;
    title: string;
    content: string;
    created_at: string;
    updated_at: string;
};

type Props = {
    posts: Post[];
};

export default function Index({ posts }: Props) {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">게시글 목록</h1>

            <div className="space-y-4">
                {posts.map((post) => (
                    <div key={post.id} className="border rounded p-4">
                        <h2 className="text-lg font-semibold">{post.title}</h2>
                        <p className="mt-2">{post.content}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
