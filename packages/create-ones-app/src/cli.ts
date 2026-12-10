import { stdin as input, stdout as output } from 'node:process'
import readline from 'node:readline/promises'
import path from 'node:path'
import {
  AVAILABLE_MODULES,
  ONES_TEMPLATES,
  type OnesModuleId,
  type OnesTemplateId,
} from './templates'
import { scaffoldProject } from './scaffold'

interface ParsedArgs {
  help: boolean
  yes: boolean
  force: boolean
  projectName?: string
  template?: OnesTemplateId
  modules?: OnesModuleId[]
  region?: string
  appId?: string
}

function parseCliArgs(argv: string[]): ParsedArgs {
  const result: ParsedArgs = { help: false, yes: false, force: false }
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    if (arg === '-h' || arg === '--help') {
      result.help = true
    } else if (arg === '-y' || arg === '--yes') {
      result.yes = true
    } else if (arg === '--force') {
      result.force = true
    } else if (arg === '--template' || arg === '-t') {
      const val = argv[++i] as OnesTemplateId | undefined
      if (val && val in ONES_TEMPLATES) result.template = val
    } else if (arg === '--modules' || arg === '-m') {
      const raw = argv[++i] || ''
      result.modules = raw
        .split(',')
        .map(s => s.trim() as OnesModuleId)
        .filter(m => AVAILABLE_MODULES.includes(m))
    } else if (arg === '--region' || arg === '-r') {
      result.region = argv[++i]
    } else if (arg === '--app-id') {
      result.appId = argv[++i]
    } else if (!arg.startsWith('-') && !result.projectName) {
      result.projectName = arg
    }
  }
  return result
}

function printHelp() {
  console.log(`
@huyooo/create-ones-app - ONES 统一多框架应用脚手架

用法:
  create-ones-app <project-name> [options]

选项:
  -t, --template <id>   模板: tanstack-start | vite-react-spa | vafast-api | fullstack-monorepo
  -m, --modules <list>  启用 SDK 模块: auth,docs,blog,feedback,pricing
  -r, --region <region> 默认部署区域 (默认 cn-beijing)
      --app-id <id>     预设 ONES_APPID
  -y, --yes             跳过交互确认，使用默认参数
      --force           允许写入非空目录
  -h, --help            显示帮助信息
`)
}

async function main() {
  const parsed = parseCliArgs(process.argv.slice(2))
  if (parsed.help) {
    printHelp()
    return
  }

  let projectName = parsed.projectName || ''
  let template: OnesTemplateId = parsed.template || 'tanstack-start'
  let modules: OnesModuleId[] = parsed.modules || ['auth', 'docs', 'feedback']
  const region = parsed.region || 'cn-beijing'

  if (!parsed.yes && (!parsed.projectName || !parsed.template)) {
    const rl = readline.createInterface({ input, output })
    try {
      if (!projectName) {
        const ans = await rl.question('项目名称 (默认 my-ones-app): ')
        projectName = ans.trim() || 'my-ones-app'
      }
      if (!parsed.template) {
        console.log('\n可选模板:')
        console.log('  1) tanstack-start      - TanStack Start SSR 全栈 SaaS (:3000)')
        console.log('  2) vite-react-spa      - Vite React SPA 控制台/AI工具 (:80)')
        console.log('  3) vafast-api          - vafast 标准后端 API (:9002)')
        console.log('  4) fullstack-monorepo  - 全栈 Monorepo (web + console + server)')
        const ans = await rl.question('选择模板 [1-4] (默认 1): ')
        const map: Record<string, OnesTemplateId> = {
          '1': 'tanstack-start',
          '2': 'vite-react-spa',
          '3': 'vafast-api',
          '4': 'fullstack-monorepo',
        }
        template = map[ans.trim()] || 'tanstack-start'
      }
      if (!parsed.modules) {
        const modAns = await rl.question(
          `启用模块 (${AVAILABLE_MODULES.join(',')}, 默认 auth,docs,feedback): `,
        )
        if (modAns.trim()) {
          modules = modAns
            .split(',')
            .map(s => s.trim() as OnesModuleId)
            .filter(m => AVAILABLE_MODULES.includes(m))
        }
      }
    } finally {
      rl.close()
    }
  }

  if (!projectName) projectName = 'my-ones-app'
  const targetDir = path.resolve(process.cwd(), projectName)

  const res = await scaffoldProject({
    projectName,
    template,
    modules,
    region,
    appId: parsed.appId,
    targetDir,
    force: parsed.force,
  })

  console.log(`\n✅ 已创建 ${projectName} (${ONES_TEMPLATES[template].label}) -> ${res.targetDir}`)
  console.log(`   已生成 ${res.filesWritten.length} 个文件（含零配置 ones.json + Dockerfile + .cnb.yml）`)
  console.log(`\n下一步:\n  cd ${projectName}\n  pnpm install\n  pnpm dev\n`)
}

main().catch((err) => {
  console.error('❌ 创建失败:', err instanceof Error ? err.message : err)
  process.exit(1)
})
