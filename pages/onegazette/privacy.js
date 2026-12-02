import DocPage from '../../components/DocPage'
import { details } from '../../data/details'

export default function OneGazettePrivacy() {
  return (
    <DocPage app="onegazette" title="Privacy policy" updated="2 December 2026" pages={details.onegazette.legal} current="/onegazette/privacy"
      description="How OneGazette handles your newsletters and mail: they stay on your devices and in your own iCloud account. No account, no server, no analytics.">
      <div className="callout">
        <p><strong>In short:</strong> OneGazette has no server and no account. The newsletters you follow, their issues, your reading
          marks and saved links are kept on your devices and synced through your own iCloud account. The developer never receives,
          sees or stores them. There is no advertising, no analytics and no tracking, and nothing is sold.</p>
      </div>

      <p>This policy covers OneGazette for iPhone, iPad and Mac, made by Subhash Jha (OneSyntax, onesyntax.in), referred to below
        as “I” or “the developer”.</p>

      <h2>What OneGazette keeps</h2>
      <table>
        <thead><tr><th>Data</th><th>Where from</th><th>What it is used for</th></tr></thead>
        <tbody>
          <tr><td>Newsletters you follow</td><td>You: the addresses you paste or import</td><td>Checking them for new issues.</td></tr>
          <tr><td>Issues and saved links</td><td>The newsletters’ feeds and sites, your mailbox, pages you save</td><td>Showing them to read,
            offline, with their images.</td></tr>
          <tr><td>Reading marks and settings</td><td>You: read, starred, archived, text size and other preferences</td><td>Keeping your
            place on every device.</td></tr>
          <tr><td>Mail account</td><td>You, only if you connect mail: address, server and folder; the app password</td><td>Reading the
            newsletter emails in that folder. The password is kept in your iCloud Keychain.</td></tr>
          <tr><td>Site sign-ins</td><td>You, only if you sign in to a newsletter’s site</td><td>Fetching the full text of paid issues.
            Cookies stay on that device.</td></tr>
        </tbody>
      </table>

      <h2>Where it is kept</h2>
      <ul>
        <li>On <strong>your devices</strong>, and in <strong>your own iCloud account</strong> (Apple’s CloudKit private database) so it
          syncs between your iPhone, iPad and Mac. Apple handles that under your Apple Account. If iCloud is off, everything stays on
          the device.</li>
        <li>OneGazette has <strong>no server</strong>. The developer cannot see, access or recover your data.</li>
        <li>Offline copies and images are kept on each device and removed when an issue is cleared.</li>
      </ul>

      <h2>What OneGazette connects to</h2>
      <ul>
        <li><strong>Newsletter sites and feeds</strong> you follow or links you save, to fetch issues and their images, like a browser
          loading those pages. Those sites see an ordinary request from your device.</li>
        <li><strong>Your mail server</strong>, only if you connect mail: OneGazette signs in over an encrypted connection and reads the
          folder you chose. It never marks, moves, deletes or sends mail.</li>
        <li><strong>Apple’s iCloud</strong>, to sync, and Apple’s notification service for new-issue alerts if you turn them on.</li>
      </ul>

      <h2>What OneGazette does not do</h2>
      <ul>
        <li>No account or sign-up, no advertising, no analytics, no tracking and no third-party SDKs that collect data.</li>
        <li>Your data is never sold, never used for advertising and never used to track you across apps or websites.</li>
        <li>No AI service is sent your newsletters or mail.</li>
      </ul>

      <h2>Updates</h2>
      <p>The Mac version downloaded from this site checks for updates by fetching a public feed from GitHub. That request contains only
        standard information such as the app and macOS version. Versions installed from the App Store are updated by the App Store.</p>

      <h2>Children</h2>
      <p>OneGazette is not directed at children under 13 and the developer does not knowingly collect anything from anyone, of any age.</p>

      <h2>Your choices and deleting your data</h2>
      <ul>
        <li>Stop following a newsletter or disconnect mail in the app at any time; disconnecting removes the password from your Keychain.</li>
        <li>Turn off iCloud for OneGazette in Settings › [your name] › iCloud (or System Settings on the Mac) to keep data on one device.</li>
        <li>Delete OneGazette’s iCloud data in Settings › [your name] › iCloud › Manage Storage, and delete the app to remove its local data.</li>
      </ul>
      <p>Because the developer holds none of your data, there is nothing to request, export or erase from the developer.</p>

      <h2>Changes</h2>
      <p>If this policy changes, the new version will be posted on this page with a new date.</p>

      <h2>Contact</h2>
      <p>Questions about privacy: see <a href="/onegazette/support">Support</a>, or open an issue at{' '}
        <a href="https://github.com/jhasubhash/onegazette-releases/issues" target="_blank" rel="noopener noreferrer">github.com/jhasubhash/onegazette-releases/issues</a>.</p>
    </DocPage>
  )
}
