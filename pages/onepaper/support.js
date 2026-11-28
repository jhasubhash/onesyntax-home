import DocPage from '../../components/DocPage'
import { details } from '../../data/details'

const faq = [
  ['Which devices do I need?',
    'Any one of: an iPhone (iOS 26 or later), an iPad (iPadOS 26 or later) or a Mac (macOS 26 or later). Signed in to the same iCloud account, they share the same library.'],
  ['My notes don’t appear on my other device.',
    'Check that iCloud Drive is on and OnePaper is allowed to use iCloud on both devices (Settings › [your name] › iCloud), and that both are signed in to the same Apple Account. The sidebar shows the sync status. A large library can take a while the first time.'],
  ['How do I use the Claude assistant?',
    'Add your Anthropic API key in Settings › AI, or on the Mac choose Claude Code, GitHub Copilot CLI or OpenCode to use your own plan. Apple Intelligence works with no key, on your device. Then press ⌘J, or tap the sparkles button.'],
  ['Can I use OnePaper with Markdown files or Obsidian?',
    'Yes. Import Markdown, or on the Mac link a file or folder: it is edited where it is, and Obsidian’s Markdown (front matter, callouts, wiki links) is kept.'],
  ['How do I connect Claude, Codex or Cursor to my notes?',
    'On the Mac, turn on the MCP server in Settings and add it to your agent with the command or JSON shown there.'],
  ['I deleted a page by mistake.',
    'Look in the Trash in the sidebar. For an earlier version of a page, open it and choose Page History.'],
  ['How do I back up or export my notes?',
    'Settings › Backups writes your whole library once a day to a folder you choose. Any page can be exported as Markdown, HTML or PDF from its menu.'],
  ['How do I delete my data?',
    'Delete pages and empty the Trash, or remove OnePaper’s data in Settings › [your name] › iCloud › Manage Storage and delete the app. OnePaper keeps no copy anywhere else.'],
]

export default function OnePaperSupport() {
  return (
    <DocPage app="onepaper" title="Support" pages={details.onepaper.legal} current="/onepaper/support"
      description="Help with OnePaper: iCloud sync, the Claude assistant, Markdown, exports and connecting AI agents.">
      <p>Need help with OnePaper, found a bug, or have an idea? Open an issue and I will get back to you.</p>
      <p><a href="https://github.com/jhasubhash/onepaper-releases/issues/new" target="_blank" rel="noopener noreferrer"><strong>Contact support &rarr;</strong></a></p>
      <p>Please include your device, its OS version and your OnePaper version. Don’t paste private notes into a public issue.</p>

      <h2>Questions</h2>
      {faq.map(([q, a]) => (
        <details key={q}><summary>{q}</summary><p>{a}</p></details>
      ))}

      <h2>Requirements</h2>
      <ul>
        <li>iPhone: iOS 26 or later. iPad: iPadOS 26 or later. Mac: macOS 26 or later.</li>
        <li>iCloud, to sync between devices (optional).</li>
      </ul>

      <h2>Also</h2>
      <ul>
        <li><a href="/onepaper/privacy">Privacy policy</a></li>
        <li><a href="https://github.com/jhasubhash/onepaper-releases/releases" target="_blank" rel="noopener noreferrer">Release notes</a></li>
      </ul>
    </DocPage>
  )
}
