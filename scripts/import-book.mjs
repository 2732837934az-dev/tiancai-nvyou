import { execFileSync } from 'node:child_process'
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { editorialSummaries } from '../docs/book/editorial-summaries.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const sourceText = '/Users/yan/Downloads/天才女友.txt'
const sourceExtras = '/Users/yan/Downloads/天才女友  番内:番外.rtf'
const chapterDir = resolve(root, 'docs/book/chapters')
const generatedCatalog = resolve(root, 'docs/book/catalog.generated.ts')
const mainParts = [[24, '第一部 · 小学与初见'], [54, '第二部 · 中学与竞赛'], [64, '第三部 · 高中与探索'], [103, '第四部 · 大学与远行'], [133, '第五部 · 科研与同行'], [Infinity, '第六部 · 事业与未来']]

const cleanLine = (line) => {
  const normalized = line.replace(/\r/g, '').replace(/^\s*[\u3000\u00a0]+/, '').trim()
  return /^所属书籍\s*：\s*天才女友$/.test(normalized) ? '' : normalized
}
const estimateMinutes = (body) => Math.max(3, Math.ceil(body.join('').length / 500))

const keyCharacters = ['林知夏', '江逾白', '林泽秋', '金百慧', '谭千澈', '洛樱', '聂天清', '段启言', '韦若星', '谷立凯', '沈昭华', '江绍祺', '邓莎莎', '杨术文', '贺尚卿', '徐凌波']

function chapterSummary(body, title, id) {
  if (editorialSummaries[id]) return editorialSummaries[id]
  const plain = displayBody(body).map(cleanLine).join('')
  const people = keyCharacters
    .map((name) => ({ name, count: plain.split(name).length - 1 }))
    .filter(({ count }) => count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 2)
    .map(({ name }) => name)
  const subject = people.length === 2 ? `${people[0]}与${people[1]}` : people[0] || '人物们'
  const chapterName = title.replace(/^第\d+章\s*·\s*/, '')
  const phase = id.startsWith('extra-') ? '番外故事' : Number(id.slice(-3)) <= 24 ? '童年校园' : Number(id.slice(-3)) <= 64 ? '中学与竞赛' : Number(id.slice(-3)) <= 103 ? '大学生活' : Number(id.slice(-3)) <= 133 ? '研究与创业' : '事业与人生'
  if (/终篇|大结局/.test(chapterName)) return `${subject}在${phase}的经历走到阶段性收束，本章回望此前的选择，也把故事引向新的生活。`
  if (/风波|事故|变故|不速之客|危机|滑铁卢|失败/.test(chapterName)) return `${subject}在${phase}遭遇“${chapterName}”带来的意外与压力。本章写他们如何应对突发变化，并重新作出选择。`
  if (/比赛|竞赛|考试|论文|研讨|组会|实验|算法|理论|模型|量子|计算|项目|合同|签约/.test(chapterName)) return `${subject}围绕“${chapterName}”展开一次学习、研究或合作。本章既推进了${phase}的主线，也让人物的能力与默契更进一步。`
  if (/家庭|生日|聚会|舞会|婚礼|求婚|告白|初吻|拥抱|约定|重聚|离别/.test(chapterName)) return `${subject}在“${chapterName}”中面对一段重要的关系时刻。本章让日常相处里的情感逐渐显形，也推动他们走向下一步。`
  return `${subject}在${phase}迎来“${chapterName}”这一段经历。本章从日常细节切入，继续铺陈人物之间的情谊、竞争与成长。`
}
function displayBody(body) {
  const footer = body.findIndex((line) => /用户上传之内容结束|声明：本书为奇书网/.test(line))
  return footer === -1 ? body : body.slice(0, footer)
}
const markdown = (title, body) => `---\nlayout: false\npage: reader\ntitle: ${title}\n---\n\n# ${title}\n\n${displayBody(body).map(cleanLine).filter((line) => line && line !== '*').join('\n\n')}\n`

function parseMain(text) {
  const lines = text.split('\n')
  const headers = []
  for (let index = 0; index < lines.length; index += 1) {
    const match = cleanLine(lines[index]).match(/^第(\d+)章\s+(.+)$/)
    if (match) headers.push({ index, number: Number(match[1]), title: `第${match[1]}章 · ${match[2]}` })
  }
  return headers.map((header, index) => {
    const body = lines.slice(header.index + 1, headers[index + 1]?.index ?? lines.length)
    const part = mainParts.find(([end]) => header.number <= end)[1]
    return { id: `main-${String(header.number).padStart(3, '0')}`, title: header.title, part, body }
  })
}

function parseExtras(text) {
  const lines = text.split('\n')
  const headers = []
  for (let index = 0; index < lines.length; index += 1) {
    const line = cleanLine(lines[index])
    if (/^天才女友\s*番外：/.test(line)) headers.push({ index, title: line.replace(/^天才女友\s*番外：\s*/, '') })
  }
  return headers.map((header, index) => {
    const body = lines.slice(header.index + 1, headers[index + 1]?.index ?? lines.length)
    const subtitleIndex = body.findIndex((line) => cleanLine(line))
    const subtitle = index === 0 && subtitleIndex >= 0 ? cleanLine(body[subtitleIndex]) : undefined
    return {
      id: `extra-${String(index + 1).padStart(2, '0')}`,
      title: subtitle ? `${header.title} ${subtitle}` : header.title,
      part: header.title.includes('前缘篇') ? '番内' : '番外',
      body: subtitle ? body.slice(subtitleIndex + 1) : body
    }
  })
}

const main = parseMain(readFileSync(sourceText, 'utf8'))
const extras = parseExtras(execFileSync('textutil', ['-convert', 'txt', '-stdout', sourceExtras], { encoding: 'utf8' }))
if (main.length !== 173 || extras.length !== 11) throw new Error(`章节识别异常：正文 ${main.length} 章，番外 ${extras.length} 篇。`)

const allChapters = [...main, ...extras]
mkdirSync(chapterDir, { recursive: true })
for (const file of readdirSync(chapterDir)) if (file.endsWith('.md')) rmSync(resolve(chapterDir, file))
for (const chapter of allChapters) writeFileSync(resolve(chapterDir, `${chapter.id}.md`), markdown(chapter.title, chapter.body))

const catalog = allChapters.map((chapter) => {
  const body = displayBody(chapter.body)
  return { id: chapter.id, title: chapter.title, part: chapter.part, href: `/book/chapters/${chapter.id}`, summary: chapterSummary(body, chapter.title, chapter.id), minutes: estimateMinutes(body), keywords: chapter.id.startsWith('extra-') ? ['番外'] : ['林知夏', '江逾白'] }
})
writeFileSync(generatedCatalog, `// 此文件由 scripts/import-book.mjs 自动生成，请勿手动编辑。\nexport const generatedChapters = ${JSON.stringify(catalog, null, 2)}\n`)
console.log(`已生成 ${main.length} 章正文与 ${extras.length} 篇番外，共 ${allChapters.length} 个阅读页面。`)
