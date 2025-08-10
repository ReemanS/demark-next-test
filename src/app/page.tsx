import { parseDocument } from "demark";
import fs from "fs";
import path from "path";
import Link from "next/link";

// simple blog interface
interface Blog {
  slug: string;
  title: string;
  date: string;
  author?: string;
  tags?: string[];
  featured?: boolean;
}

// get all blog files and parse their frontmatter
async function getBlogs(): Promise<Blog[]> {
  const blogsDir = path.join(process.cwd(), "public", "blogs");
  const files = fs.readdirSync(blogsDir).filter((file) => file.endsWith(".md"));

  const blogs = files.map((file) => {
    const content = fs.readFileSync(path.join(blogsDir, file), "utf-8");
    const parsed = parseDocument(content) as { frontmatter: any };
    const slug = file.replace(".md", "");

    return {
      slug,
      title: parsed.frontmatter.title || "Untitled",
      date: parsed.frontmatter.date || "",
      author: parsed.frontmatter.author,
      tags: parsed.frontmatter.tags,
      featured: parsed.frontmatter.featured,
    };
  });

  return blogs;
}

export default async function Home() {
  const blogs = await getBlogs();

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">My Blog Site</h1>

      {/* blog list */}
      <div className="space-y-6">
        {blogs.map((blog) => (
          <article key={blog.slug} className="border-b pb-6 border-gray-400">
            <Link href={`/blog/${blog.slug}`} className="hover:text-blue-600">
              <h2 className="text-2xl font-semibold mb-2">{blog.title}</h2>
            </Link>

            <div className="text-gray-600 text-sm mb-2">
              {blog.date} • {blog.author}
            </div>

            {blog.tags && (
              <div className="flex gap-2 mb-2">
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-gray-100 px-2 py-1 rounded text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {blog.featured && (
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                Featured
              </span>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
