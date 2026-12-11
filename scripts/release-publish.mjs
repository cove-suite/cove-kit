// Publish step of the release workflow. A plain push to main never publishes: this only runs `pnpm publish` when
// the head commit is the merged "Version packages" PR, and it skips cleanly when NPM_TOKEN is not set.
import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const run = (cmd) => execSync(cmd, { stdio: 'inherit' })
const subject = execSync('git log -1 --pretty=%s', { encoding: 'utf8' }).trim()

if (!/^chore: version packages/i.test(subject)) {
  console.log(`::notice::Not a Version packages merge (head commit: "${subject}"); nothing to publish.`)
  process.exit(0)
}
if (!process.env.NPM_TOKEN) {
  console.log('::notice::NPM_TOKEN is not set; skipping the npm publish step.')
  process.exit(0)
}

run('pnpm build')
run('pnpm publish -r --access public --provenance --no-git-checks')
run('pnpm changeset tag')
run('git push origin --tags')

// JitPack resolves a git tag as the version, and Changesets tags like "@cove-suite/icons@0.3.0" are not usable
// there, so also push a plain `icons-v<version>` tag (consumed as com.github.cove-suite.cove-kit:icons:icons-v<version>).
const iconsVersion = JSON.parse(readFileSync('packages/icons/package.json', 'utf8')).version
const jitpackTag = `icons-v${iconsVersion}`
const exists = execSync(`git ls-remote --tags origin refs/tags/${jitpackTag}`, { encoding: 'utf8' }).trim()
if (exists) {
  console.log(`::notice::${jitpackTag} already exists on origin; nothing to tag for JitPack.`)
} else {
  run(`git tag ${jitpackTag}`)
  run(`git push origin ${jitpackTag}`)
}
