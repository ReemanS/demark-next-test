# Demark Next.js Example

A simple blog implementation using my [demark](https://github.com/ReemanS/demark) markdown parser in Next.js.

## How it works

### File Structure

- `public/blogs/` -> markdown blog files
- `src/app/page.tsx` -> homepage that lists all blogs
- `src/app/blog/[slug]/` -> dynamic route for individual blog posts

### Homepage (`/`)

- Reads all `.md` files from `public/blogs/`
- Parses frontmatter to get blog metadata (title, date, author, tags)
- Displays a list of blog posts with links

### Individual blogs page (`/blog/[slug]`)

- Takes the slug from the URL (e.g., `/blog/blog_01`)
- Loads the corresponding markdown file (`blog_01.md`)
- Parses both frontmatter and content
- Displays the full blog post with formatted HTML

### Blog Files

Place your markdown files in `public/blogs/` with frontmatter:

```markdown
---
title: "My Blog Post"
date: "2025-01-01"
author: "Author Name"
tags: ["tag1", "tag2"]
featured: true
---

# Your content here

Regular markdown content...
```

## Usage

1. Add markdown files to `public/blogs/`
2. Run `npm run dev`
3. Visit `http://localhost:3000` to see the blog list
4. Click on any blog to read the full post
