import fs from 'node:fs/promises'
import path from 'node:path'
import { generateProjectFiles, type ScaffoldOptions } from './templates'

export interface ScaffoldResult {
  targetDir: string
  filesWritten: string[]
}

export async function scaffoldProject(
  options: ScaffoldOptions & { targetDir: string; force?: boolean },
): Promise<ScaffoldResult> {
  const targetDir = path.resolve(options.targetDir)

  try {
    const entries = await fs.readdir(targetDir)
    if (entries.length > 0 && !options.force) {
      throw new Error(`目标目录 ${targetDir} 非空，请使用空目录或传入 --force`)
    }
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code
    if (code !== 'ENOENT') throw err
  }

  const fileMap = generateProjectFiles(options)
  const filesWritten: string[] = []

  for (const [relPath, content] of Object.entries(fileMap)) {
    const absPath = path.join(targetDir, relPath)
    await fs.mkdir(path.dirname(absPath), { recursive: true })
    await fs.writeFile(absPath, content, 'utf8')
    filesWritten.push(relPath)
  }

  return { targetDir, filesWritten }
}
