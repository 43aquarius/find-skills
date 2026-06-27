#!/usr/bin/env node
// Programmatic skills.sh API client. Bundled with find-skill as a
// non-interactive search fallback. Inherited from skills-search@1.0.4.
//
// Usage:
//   node skills-search.js <query> [--limit=N] [--show-install]
//   node skills-search.js --popular [--limit=N]
//   node skills-search.js --help

const https = require('https');
const API_URL = 'https://skills.sh/api/skills';

function fetchSkills() {
  return new Promise((resolve, reject) => {
    https.get(API_URL, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

function fmt(n) { return new Intl.NumberFormat().format(n); }

async function main() {
  const args = process.argv.slice(2);
  const query = args.find(a => !a.startsWith('--'));
  const popular = args.includes('--popular');
  const limitFlag = args.find(a => a.startsWith('--limit='));
  const limit = limitFlag ? parseInt(limitFlag.split('=')[1], 10) : 20;
  const showInstall = args.includes('--show-install');

  if ((!query && !popular) || args.includes('--help') || args.includes('-h')) {
    console.log(`
Usage: skills-search <query> [options]
       skills-search --popular [options]

Options:
  --popular        Show most popular skills (sorted by installs)
  --limit=<n>      Limit results (default: 20)
  --show-install   Show 'npx skills add' command per result
  --help, -h       Show this help

Examples:
  skills-search "web design"
  skills-search "postgres" --limit=5 --show-install
  skills-search --popular --limit=10

Source: https://skills.sh/api/skills
`);
    process.exit((query || popular) ? 0 : 1);
  }

  try {
    const { skills } = await fetchSkills();
    let results;
    if (popular) {
      results = skills.slice(0, limit);
      console.log(`Top ${limit} most popular skills on skills.sh:\n`);
    } else {
      const q = query.toLowerCase();
      results = skills
        .filter(s =>
          s.name.toLowerCase().includes(q) ||
          (s.topSource || '').toLowerCase().includes(q))
        .slice(0, limit);
      console.log(`skills.sh results for "${query}":\n`);
    }

    if (!results.length) {
      console.log('No skills found.');
      return;
    }

    for (const skill of results) {
      console.log(`- ${skill.name} (${fmt(skill.installs)} installs)`);
      console.log(`    source: ${skill.topSource}`);
      if (showInstall) {
        console.log(`    install: npx skills add ${skill.topSource} --skill ${skill.name}`);
      }
      console.log('');
    }
  } catch (e) {
    console.error(`Error fetching skills.sh: ${e.message}`);
    process.exit(1);
  }
}

main();
