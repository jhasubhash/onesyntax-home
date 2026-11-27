import DocPage from '../../components/DocPage'
import { details } from '../../data/details'

const faq = [
  ['Which devices do I need?',
    'An iPhone with your Apple Health data, running iOS 26 or later. The Mac (macOS 26 or later), iPad (iPadOS 26 or later) and Apple Watch (watchOS 26 or later) are optional and show the same data.'],
  ['My Mac or iPad shows no data.',
    'Open OnePulse on the iPhone first and allow Health access: the iPhone is what sends your data. Pair the devices (Sync › Pair a Device), allow Local Network when asked, and keep them on the same Wi-Fi or near each other with OnePulse open. The first sync of years of history can take a while; the Sync page shows its progress.'],
  ['Why is today’s data late?',
    'iOS only lets apps read Health while the iPhone is unlocked, and decides when apps run in the background. Opening OnePulse on the iPhone reads Health and sends it to your paired devices straight away. On the Mac, leave OnePulse running (it keeps syncing with its window closed) so the iPhone can reach it.'],
  ['A metric is missing.',
    'OnePulse shows only the types you allowed. On the iPhone, go to Settings › Privacy & Security › Health › OnePulse and turn on the ones you want, then open OnePulse.'],
  ['A lab report was read wrongly.',
    'Open the report and correct the value, unit or marker by hand. Results are read on your device; clear, straight photos or the original PDF give the best results.'],
  ['How do I connect Claude, Codex or Cursor?',
    'On the Mac, move OnePulse to Applications, open the Agents page and use Add to Claude Desktop, or copy the command for Claude Code or Codex, or the JSON for Cursor and other MCP clients. The server is read-only.'],
  ['The Apple Watch app doesn’t list my workouts.',
    'Open OnePulse on the iPhone once with the Watch nearby; it sends your plan, routines and guided workouts to the Watch. Allow Health access on the Watch so it can record workouts.'],
  ['My devices don’t see each other.',
    'Check that Local Network is on for OnePulse (Settings › Privacy & Security › Local Network on iPhone and iPad; System Settings › Privacy & Security › Local Network on the Mac). Devices side by side can sync without a shared network, but not in Airplane Mode with Wi-Fi off. If the Sync page says a device is paired separately, open Pair a Device on one and scan or enter its code on the other.'],
  ['How do I delete my data?',
    'Delete the app from each device. OnePulse keeps no copy anywhere else. Workouts and measurements written to Health stay there until you delete them in the Health app.'],
]

export default function OnePulseSupport() {
  return (
    <DocPage app="onepulse" title="Support" pages={details.onepulse.legal} current="/onepulse/support"
      description="Help with OnePulse: setup, sync, lab reports, Apple Watch and connecting AI agents.">
      <p>Need help with OnePulse, found a bug, or have an idea? Open an issue and I will get back to you.</p>
      <p><a href="https://github.com/jhasubhash/onepulse-releases/issues/new" target="_blank" rel="noopener noreferrer"><strong>Contact support &rarr;</strong></a></p>
      <p>Please include your device, its OS version and your OnePulse version.
        Never include health data, lab reports or photos in a public issue.</p>

      <h2>Getting started</h2>
      <ol>
        <li>Install OnePulse on the iPhone that has your Health data and allow the types you want.</li>
        <li>Install it on your Mac or iPad, open Sync › Pair a Device there, and scan the code with the iPhone (Sync › Pair a Device). Allow Local Network on both.</li>
        <li>Keep OnePulse open on the iPhone for a minute while it sends your history. The same dashboard appears.</li>
        <li>Optional: on Apple Watch, install it from the Watch app on your iPhone.</li>
      </ol>

      <h2>Questions</h2>
      {faq.map(([q, a]) => (
        <details key={q}><summary>{q}</summary><p>{a}</p></details>
      ))}

      <h2>Requirements</h2>
      <ul>
        <li>iPhone: iOS 26 or later, with Apple Health.</li>
        <li>iPad: iPadOS 26 or later. Mac: macOS 26 or later. Apple Watch: watchOS 26 or later.</li>
        <li>Devices on the same Wi-Fi, or near each other, to sync. No iCloud needed.</li>
      </ul>

      <h2>Also</h2>
      <ul>
        <li><a href="/onepulse/privacy">Privacy policy</a></li>
        <li><a href="/onepulse/terms">Terms of use</a></li>
        <li><a href="https://github.com/jhasubhash/onepulse-releases/releases" target="_blank" rel="noopener noreferrer">Release notes</a></li>
      </ul>
    </DocPage>
  )
}
