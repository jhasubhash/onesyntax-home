import DocPage from '../../components/DocPage'
import { details } from '../../data/details'

export default function OnePulsePrivacy() {
  return (
    <DocPage app="onepulse" title="Privacy policy" updated="27 November 2026" pages={details.onepulse.legal} current="/onepulse/privacy"
      description="How OnePulse handles your health data: it stays on your own devices and goes straight between them. No server, no cloud, no account, no analytics.">
      <div className="callout">
        <p><strong>In short:</strong> OnePulse has no server. Your health data goes from Apple Health straight to your own devices,
          never to iCloud or any other cloud, and the developer never receives, sees or stores it. There is no account, no advertising, no analytics and no
          tracking, and nothing is sold or shared.</p>
      </div>

      <p>This policy covers OnePulse for iPhone, iPad, Apple Watch and Mac, made by Subhash Jha (OneSyntax, onesyntax.in), referred to
        below as “I” or “the developer”.</p>

      <h2>What OnePulse reads</h2>
      <table>
        <thead><tr><th>Data</th><th>Where from</th><th>What it is used for</th></tr></thead>
        <tbody>
          <tr><td>Health data</td><td>Apple Health (HealthKit), on iPhone, only the types you allow</td>
            <td>Charts, readiness, training load, streaks, goals, alerts and summaries. This can include activity, heart, sleep,
              workouts and routes, ECGs, body measurements, vitals, respiratory, mobility, hearing, nutrition, mindfulness and
              cycle data. You choose the types in the Health permission sheet and can change them any time in Settings › Privacy &amp; Security › Health.</td></tr>
          <tr><td>Workout data on Apple Watch</td><td>HealthKit and motion sensors, during a workout you start</td>
            <td>Live heart rate and calories, and counting reps from your wrist’s movement.</td></tr>
          <tr><td>Steps</td><td>Motion &amp; Fitness on iPhone</td><td>Keeping today’s step count, goals and the Steps widget current.</td></tr>
          <tr><td>Lab reports</td><td>PDFs, photos or camera scans you add</td><td>Reading your results, on your device, and charting them over time.</td></tr>
          <tr><td>Body check-in photos</td><td>The camera or photos you pick</td><td>Measuring progress on your device. They can be locked behind Face ID.</td></tr>
          <tr><td>What you enter</td><td>You</td><td>Goals, medications and doses, workouts, notes, tape measurements and settings.</td></tr>
        </tbody>
      </table>

      <h2>Where it is kept</h2>
      <ul>
        <li>On <strong>your devices</strong> only. Your iPhone, iPad and Mac share it <strong>directly with each other</strong>, over
          your local network or Apple’s peer-to-peer Wi-Fi, once you pair them with a code. The connection is encrypted with a key
          that only your paired devices hold. The Apple Watch gets only what a workout needs, from your iPhone.</li>
        <li>OnePulse does <strong>not</strong> store your health data in iCloud or any other cloud service.</li>
        <li>Like any app’s data, OnePulse’s data on your iPhone or iPad can be included in your device backups if you back up the
          device (to iCloud or a computer). Apple handles those backups under your Apple Account.</li>
        <li>OnePulse has <strong>no server</strong>. The developer cannot see, access or recover your data.</li>
        <li>Lab reports and photos are read <strong>on your device</strong> with Apple’s Vision and PDFKit. The weekly review is written by
          Apple Intelligence <strong>on your device</strong>.</li>
      </ul>

      <h2>What OnePulse does not do</h2>
      <ul>
        <li>No account or sign-up, no advertising, no analytics, no tracking and no third-party SDKs that collect data.</li>
        <li>Health data is never used for advertising, marketing or data mining, and is never sold or given to anyone.</li>
        <li>No data is used to track you across apps or websites owned by other companies.</li>
      </ul>

      <h2>What OnePulse writes to Apple Health</h2>
      <p>Only with your permission: workouts you log in Train or on Apple Watch (with their active energy and effort), and the waist
        measurements and body-fat estimates you enter under Body Progress. They stay in Health until you delete them there.</p>

      <h2>AI agents (Mac)</h2>
      <p>The Mac app includes an MCP server, so AI agents you choose (such as Claude, Codex or Cursor) can read your OnePulse data. It does
        nothing until <strong>you</strong> add it to an agent, and runs only when that agent starts it. It reads your local OnePulse data,
        read-only, and gives what the agent asks for to that agent. From there, the agent’s provider handles it under their own privacy
        policy. If you don’t connect an agent, nothing is shared. You can remove it from your agent’s settings at any time.</p>

      <h2>Notifications</h2>
      <p>Reminders and alerts (medications, workouts, streaks, health trends) are scheduled on your device. No push server is involved.</p>

      <h2>Updates</h2>
      <p>The Mac version downloaded from this site checks for updates by fetching a public feed from GitHub. That request contains only
        standard information such as the app and macOS version, never your data. Versions installed from the App Store are updated by
        the App Store.</p>

      <h2>Children</h2>
      <p>OnePulse is not directed at children under 13 and does not knowingly collect anything from anyone, of any age.</p>

      <h2>Your choices and deleting your data</h2>
      <ul>
        <li>Change which Health types OnePulse can read or write in Settings › Privacy &amp; Security › Health › OnePulse.</li>
        <li>Delete OnePulse from each device to remove its local data.</li>
        <li>Stop a device sharing with the others with Sync › Unpair.</li>
        <li>Data you allowed OnePulse to write to Health stays in Health until you delete it there.</li>
      </ul>
      <p>Because the developer holds none of your data, there is nothing to request, export or erase from the developer; everything is
        under your control on your devices.</p>

      <h2>Not medical advice</h2>
      <p>OnePulse shows your own data and general information. It is not a medical device and does not diagnose, treat or prevent any
        condition. Talk to a doctor about your health.</p>

      <h2>Changes</h2>
      <p>If this policy changes, the new version will be posted on this page with a new date. Material changes will also be mentioned in
        the app’s release notes.</p>

      <h2>Contact</h2>
      <p>Questions about privacy: see <a href="/onepulse/support">Support</a>, or open an issue at{' '}
        <a href="https://github.com/jhasubhash/onepulse-releases/issues" target="_blank" rel="noopener noreferrer">github.com/jhasubhash/onepulse-releases/issues</a>.</p>
    </DocPage>
  )
}
