import DocPage from '../../components/DocPage'
import { details } from '../../data/details'

export default function OnePaperPrivacy() {
  return (
    <DocPage app="onepaper" title="Privacy policy" updated="28 November 2026" pages={details.onepaper.legal} current="/onepaper/privacy"
      description="How OnePaper handles your notes: they stay on your devices and in your own iCloud account. No account, no server, no analytics.">
      <div className="callout">
        <p><strong>In short:</strong> OnePaper has no server and no account. Your notes are kept on your devices and synced through
          your own iCloud account, and the developer never receives, sees or stores them. There is no advertising, no analytics and
          no tracking, and nothing is sold. Your notes go to a third party only when you use a feature that needs one, such as the
          Claude assistant, and only what that feature needs.</p>
      </div>

      <p>This policy covers OnePaper for iPhone, iPad and Mac, made by Subhash Jha (OneSyntax, onesyntax.in), referred to below
        as “I” or “the developer”.</p>

      <h2>What OnePaper keeps</h2>
      <table>
        <thead><tr><th>Data</th><th>Where from</th><th>What it is used for</th></tr></thead>
        <tbody>
          <tr><td>Your notes</td><td>You: pages, whiteboards, scenes, animations, HTML pages, collections, tasks, comments and
            attachments</td><td>The app itself: writing, searching, linking and organising them.</td></tr>
          <tr><td>Files you add</td><td>Images, PDFs, Markdown and other files you import, share to OnePaper or link</td>
            <td>Showing and editing them in your notes. Linked files on the Mac are edited where they are and not copied.</td></tr>
          <tr><td>Photos</td><td>Only the ones you pick</td><td>Inserting them into your notes.</td></tr>
          <tr><td>Reminders</td><td>The Reminders app, only if you turn on syncing</td><td>Keeping your dated to-dos in step with
            Reminders.</td></tr>
          <tr><td>Settings and keys</td><td>You</td><td>Your preferences. API keys and tokens you enter (Claude, Todoist) are kept in your
            device’s Keychain.</td></tr>
        </tbody>
      </table>

      <h2>Where it is kept</h2>
      <ul>
        <li>On <strong>your devices</strong>, and in <strong>your own iCloud account</strong> (Apple’s CloudKit private database) so it
          syncs between your iPhone, iPad and Mac. Apple handles that under your Apple Account. If iCloud is off, your notes stay on
          the device.</li>
        <li>OnePaper has <strong>no server</strong>. The developer cannot see, access or recover your notes.</li>
        <li>Page history (earlier versions of your pages), the search index and backups are kept <strong>on your device</strong> only.
          Page history is encrypted with a key held in this device’s Keychain. Backups go to the folder you choose.</li>
        <li>Locked pages are hidden behind Face ID, Touch ID or your password in the app. They are not separately encrypted in iCloud
          beyond the protection iCloud already gives your data.</li>
        <li>Widgets and the share extension read and write only inside OnePaper’s own app group on your device.</li>
      </ul>

      <h2>When something leaves your device</h2>
      <p>Only when you use one of these features, and only what it needs:</p>
      <ul>
        <li><strong>Claude assistant and AI writing:</strong> when you ask the assistant something, the page, folder or selection you are
          working on and your question are sent to Anthropic’s Claude API with <strong>your own API key</strong>, or to the AI tool you
          chose on the Mac (Claude Code, GitHub Copilot CLI or OpenCode, under your own plan). With web search on, Anthropic may search
          the web for the answer. Anthropic (or that tool’s provider) handles it under their own privacy policy. Conversations are
          kept in your iCloud with your notes. If you choose <strong>Apple Intelligence</strong> instead, it runs on your device and
          nothing is sent. If you never use AI features, nothing is sent.</li>
        <li><strong>Papers:</strong> when you add a paper, its title, arXiv id or DOI is looked up on arXiv and Crossref to fill in its
          details.</li>
        <li><strong>Links and embeds:</strong> a link you add may be fetched to show its title, preview or player (for example from
          YouTube, Vimeo, Loom, Spotify or Figma), like opening it in a browser.</li>
        <li><strong>Websites:</strong> sites you keep open in the Web section are loaded like a browser loads them. Sign-ins and cookies
          stay on that device.</li>
        <li><strong>Todoist:</strong> if you connect Todoist, your dated to-dos are sent to your Todoist account with your token.</li>
        <li><strong>HTML pages</strong> you add can reach the network only if you allow it for that page.</li>
      </ul>

      <h2>What OnePaper does not do</h2>
      <ul>
        <li>No account or sign-up, no advertising, no analytics, no tracking and no third-party SDKs that collect data.</li>
        <li>Your notes are never sold, never used for advertising and never used to track you across apps or websites.</li>
        <li>The developer does not use your notes to train AI models.</li>
      </ul>

      <h2>AI agents (Mac)</h2>
      <p>The Mac app can run an MCP server so AI agents you choose (such as Claude, Codex or Cursor) can read and write your notes. It is
        off until <strong>you</strong> turn it on, listens only on your Mac and needs a token you give the agent. What an agent reads goes
        to that agent, and its provider handles it under their own privacy policy. Locked pages are never shared.</p>

      <h2>Updates</h2>
      <p>The Mac version downloaded from this site checks for updates by fetching a public feed from GitHub. That request contains only
        standard information such as the app and macOS version, never your notes. Versions installed from the App Store are updated by
        the App Store.</p>

      <h2>Children</h2>
      <p>OnePaper is not directed at children under 13 and the developer does not knowingly collect anything from anyone, of any age.</p>

      <h2>Your choices and deleting your data</h2>
      <ul>
        <li>Delete pages in the app; emptying the Trash deletes them from all your devices.</li>
        <li>Turn off iCloud for OnePaper in Settings › [your name] › iCloud (or System Settings on the Mac) to keep notes on one device.</li>
        <li>Delete OnePaper’s iCloud data in Settings › [your name] › iCloud › Manage Storage, and delete the app to remove its local data.</li>
        <li>Remove your Claude key or Todoist token in OnePaper’s Settings, or turn the assistant off entirely in Settings › AI.</li>
      </ul>
      <p>Because the developer holds none of your data, there is nothing to request, export or erase from the developer. You can export
        your notes yourself any time (Markdown, HTML, PDF or a full backup).</p>

      <h2>Changes</h2>
      <p>If this policy changes, the new version will be posted on this page with a new date. Material changes will also be mentioned in
        the app’s release notes.</p>

      <h2>Contact</h2>
      <p>Questions about privacy: see <a href="/onepaper/support">Support</a>, or open an issue at{' '}
        <a href="https://github.com/jhasubhash/onepaper-releases/issues" target="_blank" rel="noopener noreferrer">github.com/jhasubhash/onepaper-releases/issues</a>.</p>
    </DocPage>
  )
}
