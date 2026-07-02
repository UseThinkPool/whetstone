#!/usr/bin/env node
// whetstone — install a pack of Claude Code skills into .claude/skills/
// Usage:
//   npx whetstone            install into ./.claude/skills (this project)
//   npx whetstone --global   install into ~/.claude/skills (all projects)
//   npx whetstone --list     list the skills without installing

import { cpSync, mkdirSync, readdirSync, existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { homedir } from 'node:os'

const here = dirname(fileURLToPath(import.meta.url))
const skillsDir = join(here, '..', 'skills')
const args = process.argv.slice(2)
const wantGlobal = args.includes('--global') || args.includes('-g')
const listOnly = args.includes('--list') || args.includes('-l')

const c = { dim: s => `\x1b[2m${s}\x1b[0m`, cyan: s => `\x1b[36m${s}\x1b[0m`, bold: s => `\x1b[1m${s}\x1b[0m` }

const skills = readdirSync(skillsDir, { withFileTypes: true })
  .filter(d => d.isDirectory())
  .map(d => {
    let desc = ''
    try {
      const md = readFileSync(join(skillsDir, d.name, 'SKILL.md'), 'utf8')
      const m = md.match(/^description:\s*(.+)$/mi)
      if (m) desc = m[1].replace(/\.\s.*$/, '.').slice(0, 90)
    } catch {}
    return { name: d.name, desc }
  })

console.log('\n  ' + c.cyan('▟ whetstone') + c.dim(' — sharpen your coding agent\n'))

if (listOnly) {
  for (const s of skills) console.log('  ' + c.bold(s.name.padEnd(22)) + c.dim(s.desc))
  console.log(`\n  ${skills.length} skills. Run ${c.cyan('npx whetstone')} to install.\n`)
  process.exit(0)
}

const base = wantGlobal
  ? join(homedir(), '.claude', 'skills')
  : join(process.cwd(), '.claude', 'skills')

mkdirSync(base, { recursive: true })
let added = 0, skipped = 0
for (const s of skills) {
  const dest = join(base, s.name)
  if (existsSync(dest)) { skipped++; continue }
  cpSync(join(skillsDir, s.name), dest, { recursive: true })
  added++
  console.log('  ' + c.cyan('+') + ' ' + c.bold(s.name.padEnd(22)) + c.dim(s.desc))
}

console.log(`\n  ${added} installed${skipped ? `, ${skipped} already present` : ''} → ${c.dim(base)}`)
console.log('  ' + c.dim('Start a new Claude Code session to load them.\n'))
