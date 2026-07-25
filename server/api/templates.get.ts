import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { classify, getCategoryList } from '../utils/categories'

const URLS_FILE = resolve(process.cwd(), 'server/data/urls.txt')
const SCREENSHOTS_DIR = resolve(process.cwd(), 'public/screenshots')

interface Template {
  id: string
  name: string
  fullName: string
  url: string
  category: string
  hasScreenshot: boolean
}

export default defineEventHandler((): {
  templates: Template[]
  categories: string[]
} => {
  const templates: Template[] = []

  if (!existsSync(URLS_FILE)) {
    return { templates: [], categories: [] }
  }

  const content = readFileSync(URLS_FILE, 'utf-8')
  const lines = content.split('\n')

  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue

    const parts = trimmed.split('|', 2)
    if (parts.length !== 2) continue

    const fullName = parts[0].trim()
    const url = parts[1].trim()

    const match = fullName.match(/^(\d+)_(.+)$/)
    const id = match ? match[1] : ''
    const name = match ? match[2] : fullName

    const screenshotPath = resolve(SCREENSHOTS_DIR, `${fullName}.webp`)
    const hasScreenshot = existsSync(screenshotPath)

    templates.push({
      id,
      name,
      fullName,
      url,
      category: classify(fullName),
      hasScreenshot,
    })
  }

  return {
    templates,
    categories: getCategoryList(),
  }
})
