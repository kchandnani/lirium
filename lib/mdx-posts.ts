import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const postsDirectory = path.join(process.cwd(), 'content/blog')

export type PostMetadata = {
  slug: string
  title: string
  description: string
  date: string
  tags: string[]
  image?: string
}

export type Post = PostMetadata & {
  content: string
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(postsDirectory)
  const posts = fileNames
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => {
      const fullPath = path.join(postsDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data, content } = matter(fileContents)

      return {
        slug: data.slug as string,
        title: data.title as string,
        description: data.description as string,
        date: data.date as string,
        tags: data.tags as string[],
        image: (data.image as string | undefined) ?? undefined,
        content,
      }
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1))

  return posts
}

export function getPost(slug: string): Post | undefined {
  const posts = getAllPosts()
  return posts.find((p) => p.slug === slug)
}

// Tags are stored in caps in frontmatter; show the first one in sentence
// case, keeping acronyms and product names as written.
const KEEP: Record<string, string> = {
  AI: 'AI', FTC: 'FTC', API: 'API', GEMINI: 'Gemini', CLAUDE: 'Claude',
  CHATGPT: 'ChatGPT', OPENAI: 'OpenAI', COLORADO: 'Colorado',
  CALIFORNIA: 'California', ETIQA: 'Etiqa', HEALTH: 'Health',
}
export function formatTag(tag: string) {
  return tag
    .split(' ')
    .map((w, i) => KEEP[w] ?? (i === 0 ? w[0] + w.slice(1).toLowerCase() : w.toLowerCase()))
    .join(' ')
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`)
    .toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    })
}
