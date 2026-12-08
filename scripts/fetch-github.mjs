// Fetches live GitHub profile + repo data at build time and writes src/data/github.json.
// If the API can't be reached (offline, rate limit), the committed snapshot is kept, so the build never fails.
import { writeFile, readFile } from 'node:fs/promises'

const USER = 'Rishabh-Kothari-tech'
const OUT = new URL('../src/data/github.json', import.meta.url)
const headers = { 'User-Agent': 'portfolio-build', Accept: 'application/vnd.github+json' }
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

async function get(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers, signal: AbortSignal.timeout(15000) })
  if (!res.ok) throw new Error(`${path} -> HTTP ${res.status}`)
  return res.json()
}

try {
  const user = await get(`/users/${USER}`)
  const repos = await get(`/users/${USER}/repos?sort=updated&per_page=100`)
  const data = {
    fetchedAt: new Date().toISOString(),
    user: {
      name: user.name, login: user.login, bio: user.bio, location: user.location,
      company: user.company, avatar: user.avatar_url, followers: user.followers, publicRepos: user.public_repos,
    },
    repos: repos
      .filter((r) => !r.fork)
      .map((r) => ({
        name: r.name, url: r.html_url, description: r.description, language: r.language,
        stars: r.stargazers_count, topics: r.topics ?? [], homepage: r.homepage || null, pushedAt: r.pushed_at,
      })),
  }
  await writeFile(OUT, JSON.stringify(data, null, 2) + '\n')
  console.log(`github.json updated: ${data.repos.length} repos`)
} catch (err) {
  await readFile(OUT) // throws if there is no snapshot either
  console.warn(`GitHub fetch skipped (${err.message}); using committed snapshot.`)
}
