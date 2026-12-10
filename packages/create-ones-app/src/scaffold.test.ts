import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { scaffoldProject } from './scaffold'
import { AVAILABLE_MODULES, ONES_TEMPLATES, type OnesTemplateId } from './templates'

describe('@huyooo/create-ones-app', () => {
  it('scaffolds all 4 official templates with valid ones.json, package.json, Dockerfile & modules', async () => {
    const tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'ones-cli-test-'))
    try {
      const templates = Object.keys(ONES_TEMPLATES) as OnesTemplateId[]
      for (const tpl of templates) {
        const dir = path.join(tmpRoot, tpl)
        const res = await scaffoldProject({
          projectName: `demo-${tpl}`,
          template: tpl,
          modules: AVAILABLE_MODULES,
          region: 'cn-beijing',
          appId: '66a0d5b35203890887f0e1a4',
          targetDir: dir,
        })

        expect(res.filesWritten).toContain('ones.json')
        expect(res.filesWritten).toContain('package.json')
        expect(res.filesWritten).toContain('Dockerfile')
        expect(res.filesWritten).toContain('.cnb.yml')
        expect(res.filesWritten).toContain('.env.example')

        const onesRaw = await fs.readFile(path.join(dir, 'ones.json'), 'utf8')
        const onesJson = JSON.parse(onesRaw) as {
          template: string
          region: string
          modules: string[]
          services: unknown[]
        }
        expect(onesJson.template).toBe(tpl)
        expect(onesJson.region).toBe('cn-beijing')
        expect(onesJson.modules).toEqual(AVAILABLE_MODULES)
        expect(onesJson.services.length).toBeGreaterThanOrEqual(1)

        const pkgRaw = await fs.readFile(path.join(dir, 'package.json'), 'utf8')
        expect(() => JSON.parse(pkgRaw)).not.toThrow()
      }
    } finally {
      await fs.rm(tmpRoot, { recursive: true, force: true })
    }
  })
})
