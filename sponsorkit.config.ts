// sponsorkit.config.ts
// Generates the Kornia sponsor avatar wall (profile/sponsors.svg) embedded in the READMEs.
// Run in the kornia/.github repo — one source of truth for the org's sponsors.
// Docs: https://github.com/antfu/sponsorkit
//
// Local run:  SPONSORKIT_GITHUB_TOKEN=xxx SPONSORKIT_GITHUB_LOGIN=kornia npx sponsorkit@latest
// CI:         see .github/workflows/sponsorkit.yml
//
// Token must be a PAT from a kornia org owner with scopes read:org + read:user
// (org Sponsors data is only readable by an org-admin token).
// Plain object export — avoids importing `sponsorkit` from the config, which breaks under npx.

export default {
  mode: 'sponsors',
  outputDir: './profile',    // lands next to profile/README.md → org README embeds ./sponsors.svg
  formats: ['svg', 'png'],
  width: 800,
  github: {
    login: 'kornia',
    type: 'organization',
  },
  // Add if Kornia adds these funding routes; sponsorkit merges providers:
  // opencollective: { slug: 'kornia' },
  // polar: { organization: 'kornia' },
  renders: [
    { name: 'sponsors', renderer: 'circles' },
  ],
}
