const SERVER_URL = 'http://localhost:3001'

export async function seedTestData(storySlug: string): Promise<Record<string, string>> {
  const res = await fetch(`${SERVER_URL}/api/test/seed`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ story: storySlug }),
  })

  if (!res.ok) {
    throw new Error(`Seed failed for story "${storySlug}": ${res.statusText}`)
  }

  return res.json()
}

export async function cleanupTestData(storySlug: string): Promise<void> {
  const res = await fetch(`${SERVER_URL}/api/test/cleanup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ story: storySlug }),
  })

  if (!res.ok) {
    throw new Error(`Cleanup failed for story "${storySlug}": ${res.statusText}`)
  }
}
