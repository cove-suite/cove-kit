// Publish step of the release workflow. A plain push to main with nothing new never publishes: this only
// publishes when the head commit is the merged "Version packages" PR (squash commit, or the second parent of a
// merge commit) or when a public package has a version that is not on npm yet. It skips cleanly when NPM_TOKEN
// is not set. Run with --dry-run to print the decision without publishing.
import { execSync } from 'node:child_process'
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs'

const dryRun = process.argv.includes('--dry-run')
const run = (cmd) => execSync(cmd, { stdio: 'inherit' })
const out = (cmd) => execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
const isVersionSubject = (s) => /^chore: version packages/i.test(s)

function headIsVersionMerge() {
  const subject = out('git log -1 --pretty=%s')
  if (isVersionSubject(subject)) return `head commit is "${subject}"`
  try {
    const second = out('git log -1 --pretty=%s HEAD^2')
    if (isVersionSubject(second)) return `merge commit's second parent is "${second}"`
  } catch {
    // not a merge commit
  }
  return null
}

function unpublishedPackages() {
  const result = []
  for (const dir of readdirSync('packages')) {
    const file = `packages/${dir}/package.json`
    if (!existsSync(file)) continue
    const pkg = JSON.parse(readFileSync(file, 'utf8'))
    if (pkg.private || !pkg.name || !pkg.version) continue
    let published = ''
    try {
      published = out(`npm view ${pkg.name}@${pkg.version} version`)
    } catch {
      // npm view exits non-zero (E404) when the version does not exist
    }
    if (published !== pkg.version) result.push(`${pkg.name}@${pkg.version}`)
  }
  return result
}

const reasons = []
const versionMerge = headIsVersionMerge()
if (versionMerge) reasons.push(versionMerge)
const unpublished = unpublishedPackages()
if (unpublished.length) reasons.push(`unpublished versions: ${unpublished.join(', ')}`)

// changesets/action reads this file for the releases and tags it creates; an empty file means "nothing published".
const touchOutput = () => {
  if (process.env.CHANGESETS_OUTPUT && !existsSync(process.env.CHANGESETS_OUTPUT)) {
    writeFileSync(process.env.CHANGESETS_OUTPUT, '')
  }
}

if (!reasons.length) {
  console.log('::notice::Nothing new to publish (no Version packages merge, every package version is on npm).')
  if (dryRun) console.log('decision: skip')
  touchOutput()
  process.exit(0)
}
console.log(`Publishing: ${reasons.join('; ')}`)
if (dryRun) {
  console.log('decision: publish')
  process.exit(0)
}
if (!process.env.NPM_TOKEN) {
  console.log('::notice::NPM_TOKEN is not set; skipping the npm publish step.')
  touchOutput()
  process.exit(0)
}

run('pnpm build')
// `changeset publish` publishes every unpublished version, creates the git tags and writes the CHANGESETS_OUTPUT
// file that changesets/action uses to create GitHub releases.
run('pnpm changeset publish')
run('git push origin --tags')

// JitPack resolves a git tag as the version, and Changesets tags like "@cove-suite/icons@0.3.0" are not usable
// there, so also push a plain `icons-v<version>` tag (consumed as com.github.cove-suite:cove-kit:icons-v<version>).
const iconsVersion = JSON.parse(readFileSync('packages/icons/package.json', 'utf8')).version
const jitpackTag = `icons-v${iconsVersion}`
const exists = execSync(`git ls-remote --tags origin refs/tags/${jitpackTag}`, { encoding: 'utf8' }).trim()
if (exists) {
  console.log(`::notice::${jitpackTag} already exists on origin; nothing to tag for JitPack.`)
} else {
  run(`git tag ${jitpackTag}`)
  run(`git push origin ${jitpackTag}`)
}
