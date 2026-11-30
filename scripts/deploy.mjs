// Deploys cleoengine.com from this machine with the Firebase CLI: `npm run deploy` (live) or
// `npm run deploy:preview` (a preview channel with its own URL, gone after 7 days). The push to main does the
// same through .github/workflows/deploy.yml; this is for when you want it now, or want a look first.
//
// Needs FIREBASE_PROJECT_ID, read from .env.local (see .env.example), and the Firebase CLI signed in with the
// account that owns the project (`firebase login:list` shows which one is in use).
import { spawnSync } from 'node:child_process'

const preview = process.argv.includes('--preview')
const project = process.env.FIREBASE_PROJECT_ID?.trim()

if (!project) {
  console.error(`No Firebase project to deploy to.

Put the Cleo project's id in .env.local, beside package.json:

  FIREBASE_PROJECT_ID=<the project id>

It is the same value as the FIREBASE_PROJECT_ID variable in the repositories' GitHub settings, and the Firebase
console shows it under Project settings.`)
  process.exit(1)
}

/** Runs a command where the user can see it, and stops this script when it fails. */
function run(command, args) {
  console.log(`\n> ${command} ${args.join(' ')}`)
  // A shell on Windows, where npm and firebase are .cmd files; each argument is a plain word, so nothing to quote.
  const result = spawnSync(command, args, { stdio: 'inherit', shell: process.platform === 'win32' })
  if (result.error || result.status !== 0) {
    if (command === 'firebase' && (result.error?.code === 'ENOENT' || result.status === 9009 || result.status === 127)) {
      console.error('\nThe Firebase CLI is not installed: npm install -g firebase-tools, then firebase login.')
    }
    process.exit(result.status || 1)
  }
}

const firebaseFound = spawnSync('firebase', ['--version'], { stdio: 'ignore', shell: process.platform === 'win32' })
if (firebaseFound.error || firebaseFound.status !== 0) {
  console.error('The Firebase CLI is not installed: npm install -g firebase-tools, then firebase login.')
  process.exit(1)
}

run('npm', ['run', 'build'])

if (preview) {
  run('firebase', ['hosting:channel:deploy', 'preview', '--expires', '7d', '--project', project])
} else {
  const stamp = new Date().toISOString().slice(0, 16).replace('T', '_')
  run('firebase', ['deploy', '--only', 'hosting', '--project', project, '--message', `local_${stamp}`])
}
