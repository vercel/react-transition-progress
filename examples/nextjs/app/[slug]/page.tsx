import { unstable_noStore } from "next/cache";
import { redirect } from "next/navigation";
import { Link } from "react-transition-progress/next";

export default async function SlowPage({ params: promisedParams }: { params: { slug: string } }) {
    const params = await promisedParams
    const { slug } = params
    unstable_noStore();
    // Introduces artificial slowdown
    await new Promise((resolve) => setTimeout(resolve, 3000));

    if (slug === 'foo') {
        redirect('/bar')
    }

    return (
        <div className="m-10">
            <h1 className="mb-2 text-4xl font-semibold">Slow page, artificially slowed by 1 second</h1>
            <h2>{slug}</h2>
            <Link href="/">Go to home page</Link>
        </div>
    );
}
