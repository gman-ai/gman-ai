// Rewrites the marked sections of README.md from public sources:
// npm release history and merged pull requests on the public repos.
// Node 20+, no dependencies. GITHUB_TOKEN is optional (raises the API rate limit).
import { readFile, writeFile } from "node:fs/promises";

const PACKAGES = ["@gman-ai/recorder"];
const REPOS = ["getmyagentnow/recorder", "gman-ai/triage-agent", "gman-ai/gex-cron-runner"];
const RELEASES = 6;
const SHIPPED = 8;

const gh = async (path) => {
  const headers = { accept: "application/vnd.github+json", "user-agent": "profile-readme" };
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com/${path}`, { headers });
  if (!res.ok) throw new Error(`GitHub ${path}: ${res.status}`);
  return res.json();
};

async function releases() {
  const rows = [];
  for (const name of PACKAGES) {
    const res = await fetch(`https://registry.npmjs.org/${name.replace("/", "%2F")}`);
    if (!res.ok) throw new Error(`npm ${name}: ${res.status}`);
    const doc = await res.json();
    for (const [version, when] of Object.entries(doc.time)) {
      if (!/^\d+\.\d+\.\d+$/.test(version)) continue; // skip created/modified and prereleases
      rows.push({ when, text: `[${name} ${version}](https://www.npmjs.com/package/${name}/v/${version})` });
    }
  }
  return rows.sort((a, b) => b.when.localeCompare(a.when)).slice(0, RELEASES);
}

async function shipped() {
  const rows = [];
  for (const repo of REPOS) {
    const pulls = await gh(`repos/${repo}/pulls?state=closed&sort=updated&direction=desc&per_page=30`);
    for (const p of pulls) {
      if (!p.merged_at) continue;
      const title = p.title.replace(/[[\]|]/g, "");
      rows.push({ when: p.merged_at, text: `[${title}](${p.html_url}) · ${repo.split("/")[1]}` });
    }
  }
  return rows.sort((a, b) => b.when.localeCompare(a.when)).slice(0, SHIPPED);
}

const list = (rows) => rows.map((r) => `- ${r.text} · ${r.when.slice(0, 10)}`).join("\n");

function replace(doc, marker, body) {
  const re = new RegExp(`(<!-- ${marker} starts -->)[\\s\\S]*?(<!-- ${marker} ends -->)`);
  if (!re.test(doc)) throw new Error(`marker ${marker} not found`);
  return doc.replace(re, `$1\n${body}\n$2`);
}

const path = new URL("./README.md", import.meta.url);
let doc = await readFile(path, "utf8");
doc = replace(doc, "releases", list(await releases()));
doc = replace(doc, "shipped", list(await shipped()));
await writeFile(path, doc);
