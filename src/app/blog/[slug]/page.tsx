import { parseDocument } from "demark";
import fs from "fs";
import path from "path";
import Link from "next/link";
import { notFound } from "next/navigation";

// get single blog by slug
async function getBlog(slug: string) {
  const blogsDir = path.join(process.cwd(), "public", "blogs");
  const filePath = path.join(blogsDir, `${slug}.md`);

  // check if file exists
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const content = fs.readFileSync(filePath, "utf-8");
  const parsed = parseDocument(content) as {
    frontmatter: any;
    content: string;
  };

  return {
    frontmatter: {
      title: parsed.frontmatter.title || "Untitled",
      date: parsed.frontmatter.date || "",
      author: parsed.frontmatter.author,
      tags: parsed.frontmatter.tags,
      featured: parsed.frontmatter.featured,
    },
    content: parsed.content,
  };
}

export default async function BlogPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const blog = await getBlog(slug);

  if (!blog) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      <Link
        href="/"
        className="text-blue-600 hover:underline mb-6 inline-block"
      >
        &lt; Back to all blogs
      </Link>

      {/* Blog header */}
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{blog.frontmatter.title}</h1>

        <div className="text-gray-600 mb-4">
          {blog.frontmatter.date} • {blog.frontmatter.author}
        </div>

        {blog.frontmatter.tags && (
          <div className="flex gap-2 mb-4">
            {blog.frontmatter.tags.map((tag: string) => (
              <span key={tag} className="bg-gray-100 px-2 py-1 rounded text-sm">
                {tag}
              </span>
            ))}
          </div>
        )}

        {blog.frontmatter.featured && (
          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
            Featured
          </span>
        )}
      </header>

      {/* Blog content (rendered HTML from markdown) */}
      <article
        className="md"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />
    </div>
  );
}
