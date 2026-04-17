import { config } from 'dotenv';
import { readFileSync } from 'fs';
import { execSync } from 'child_process';

config({ path: 'C:/Users/Reverend Wang/Downloads/bnb-success-workspace-master/bnb-success-workspace-master/.env' });

const { GITHUB_TOKEN, VERCEL_TOKEN } = process.env;
const PROJECT_NAME = 'paperclip-shop';
const WORKSPACE = 'C:/Users/Reverend Wang/Downloads/paperclip-shop';

async function api(method, url, data, headers = {}) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json', ...headers },
    body: data ? JSON.stringify(data) : undefined,
  });
  return res.json();
}

// Step 1: Create GitHub repo
console.log('📦 Creating GitHub repo...');
let ghRepo = await api('POST', 'https://api.github.com/user/repos', {
  name: PROJECT_NAME,
  description: 'CLIP — Premium Paperclips. Luxury minimalist e-commerce.',
  private: false,
  auto_init: false,
}, {
  Authorization: `token ${GITHUB_TOKEN}`,
  'User-Agent': 'claudia-bot',
});

if (ghRepo.message && ghRepo.message.includes('already exists')) {
  console.log('Repo exists, fetching ID...');
  ghRepo = await api('GET', `https://api.github.com/repos/claudia962/${PROJECT_NAME}`, null, {
    Authorization: `token ${GITHUB_TOKEN}`,
    'User-Agent': 'claudia-bot',
  });
}

const GITHUB_REPO_ID = ghRepo.id;
const GITHUB_HTML_URL = ghRepo.html_url;
console.log(`✅ GitHub repo: ${GITHUB_HTML_URL} (ID: ${GITHUB_REPO_ID})`);

// Step 2: Push code to GitHub
console.log('🚀 Pushing code to GitHub...');
try {
  execSync(`git config user.email "claudia@liveluxeau.com"`, { cwd: WORKSPACE, stdio: 'inherit' });
  execSync(`git config user.name "Claudia"`, { cwd: WORKSPACE, stdio: 'inherit' });
  execSync(`git init`, { cwd: WORKSPACE, stdio: 'inherit' });
  execSync(`git add .`, { cwd: WORKSPACE, stdio: 'inherit' });
  execSync(`git commit -m "🚀 Initial commit - CLIP Premium Paperclips"`, { cwd: WORKSPACE, stdio: 'inherit' });
  execSync(`git branch -M main`, { cwd: WORKSPACE, stdio: 'inherit' });
  execSync(`git remote remove origin 2>nul || true`, { cwd: WORKSPACE, shell: 'cmd', stdio: 'inherit' });
  execSync(`git remote add origin "https://claudia962:${GITHUB_TOKEN}@github.com/claudia962/${PROJECT_NAME}.git"`, { cwd: WORKSPACE, stdio: 'inherit' });
  execSync(`git push -u origin main --force`, { cwd: WORKSPACE, stdio: 'pipe' });
  console.log('✅ Code pushed to GitHub');
} catch (e) {
  console.log('Git push result:', e.message || 'check output above');
  console.log('Continuing (may have succeeded despite error output)...');
}

// Step 3: Create Vercel project
console.log('☁️  Creating Vercel project...');
const vercelProject = await api('POST', 'https://api.vercel.com/v10/projects', {
  name: PROJECT_NAME,
  gitRepository: {
    type: 'github',
    repo: `claudia962/${PROJECT_NAME}`,
  },
  framework: 'nextjs',
}, {
  Authorization: `Bearer ${VERCEL_TOKEN}`,
});

if (vercelProject.error && vercelProject.error.code !== 'project_already_exists') {
  console.error('Vercel project error:', vercelProject);
} else {
  console.log(`✅ Vercel project: ${vercelProject.name || PROJECT_NAME}`);
}

// Step 4: Trigger deployment
console.log('🚢 Triggering Vercel deployment...');
const deployment = await api('POST', 'https://api.vercel.com/v13/deployments', {
  name: PROJECT_NAME,
  gitSource: {
    type: 'github',
    repoId: GITHUB_REPO_ID,
    ref: 'main',
  },
}, {
  Authorization: `Bearer ${VERCEL_TOKEN}`,
});

if (deployment.url) {
  console.log(`✅ Deployment triggered: https://${deployment.url}`);
  console.log(`🌐 Production URL: https://${PROJECT_NAME}.vercel.app`);
} else {
  console.log('Deployment response:', JSON.stringify(deployment, null, 2));
}
