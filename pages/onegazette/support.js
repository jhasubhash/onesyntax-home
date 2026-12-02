import DocPage from '../../components/DocPage'
import { details } from '../../data/details'

const faq = [
  ['Which devices do I need?',
    'Any one of: an iPhone (iOS 26 or later), an iPad (iPadOS 26 or later) or a Mac (macOS 26 or later). Signed in to the same iCloud account, they share the same newsletters and reading marks.'],
  ['How do I follow a newsletter?',
    'Open Newsletters and paste its address: name.substack.com, a blog, a Beehiiv, Ghost, Buttondown or Medium page, or the RSS/Atom feed itself. OneGazette finds the feed and takes the latest issues, then checks every half hour while it is open. Import OPML brings a list over from another reader.'],
  ['How do I read newsletters from my email?',
    'Newsletters › Connect Mail. Choose your provider (Gmail, iCloud Mail, Fastmail, Yahoo or any IMAP server), enter your address and an app password made in your mail account’s security settings, then pick the folder or label your newsletters land in. OneGazette only reads: nothing is marked, moved or sent. Outlook and Microsoft 365 are not supported.'],
  ['A paid newsletter shows only the preview.',
    'Feeds carry only the free part of a paid issue. Choose Sign In… from the newsletter’s menu and sign in to its site once, or read it from your mail, where paid issues arrive in full.'],
  ['Something I read on one device is still unread on another.',
    'Check that iCloud is on for OneGazette on both devices (Settings › [your name] › iCloud) and that both use the same Apple Account. Settings › iCloud shows the sync status. Changes usually arrive within a minute while the app is open.'],
  ['Images don’t show.',
    'Turn on images with the picture button in the reader. Offline copies are kept for issues from the last 30 days; older ones load their images from the web.'],
  ['How do I delete my data?',
    'Stop following newsletters and delete the app from each device. To remove the copy in iCloud, go to Settings › [your name] › iCloud › Manage Storage › OneGazette and delete its data. Disconnecting mail removes the password from your Keychain.'],
]

export default function OneGazetteSupport() {
  return (
    <DocPage app="onegazette" title="Support" pages={details.onegazette.legal} current="/onegazette/support"
      description="Help with OneGazette: following newsletters, reading from your mail, paid newsletters and iCloud sync.">
      <p>Need help with OneGazette, found a bug, or have an idea? Open an issue and I will get back to you.</p>
      <p><a href="https://github.com/jhasubhash/onegazette-releases/issues/new" target="_blank" rel="noopener noreferrer"><strong>Contact support &rarr;</strong></a></p>
      <p>Please include your device, its OS version and your OneGazette version. Don’t paste passwords or private email into a public issue.</p>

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
        <li><a href="/onegazette/privacy">Privacy policy</a></li>
        <li><a href="https://github.com/jhasubhash/onegazette-releases/releases" target="_blank" rel="noopener noreferrer">Release notes</a></li>
      </ul>
    </DocPage>
  )
}
