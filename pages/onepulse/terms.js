import DocPage from '../../components/DocPage'
import { details } from '../../data/details'

export default function OnePulseTerms() {
  return (
    <DocPage app="onepulse" title="Terms of use" updated="27 November 2026" pages={details.onepulse.legal} current="/onepulse/terms"
      description="Terms of use for OnePulse, including the medical disclaimer.">
      <div className="callout">
        <p><strong>OnePulse is not a medical device.</strong> It shows your own data and general information. It does not diagnose, treat,
          cure or prevent any disease or condition, and it is no substitute for advice from a doctor or other qualified health
          professional. Never ignore medical advice or delay seeking it because of something in OnePulse. In an emergency, call your
          local emergency number.</p>
      </div>

      <h2>The agreement</h2>
      <p>These terms apply to OnePulse for iPhone, iPad, Apple Watch and Mac, made by Subhash Jha (OneSyntax). By using OnePulse you agree
        to them. If you got OnePulse from the App Store, Apple’s{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener noreferrer">Licensed Application End User License Agreement</a>{' '}
        also applies, and these terms add to it.</p>

      <h2>Licence</h2>
      <p>You may install and use OnePulse on devices you own or control, for your personal, non-commercial use. You may not resell it,
        or reverse engineer it except where the law allows.</p>

      <h2>Health information</h2>
      <ul>
        <li>Readiness, training load, calorie estimates, lab findings, alerts, reviews and other insights are calculated from your data
          with general methods. They can be wrong or incomplete, for example when a sensor misreads or a lab report is read
          incorrectly. Check important values against the original source.</li>
        <li>Workout suggestions, weights and plans are general guidance. Stop if you feel pain, dizziness or shortness of breath, and
          check with a doctor before starting a new exercise programme, especially if you have a medical condition.</li>
        <li>Medication reminders are a convenience and may not fire (for example if notifications are off or the device is off). Do not
          rely on them alone.</li>
      </ul>

      <h2>AI agents</h2>
      <p>If you connect an AI agent to OnePulse’s MCP server on the Mac, you choose to give that agent your data. Its answers come from
        that agent, not from OnePulse, and its use of your data is governed by its provider’s terms and privacy policy.</p>

      <h2>Your data</h2>
      <p>Your data is yours. It stays on your devices and in your iCloud account as described in the{' '}
        <a href="/onepulse/privacy">privacy policy</a>. Keep your own backups of anything you can’t afford to lose.</p>

      <h2>No warranty</h2>
      <p>OnePulse is provided “as is”, without warranty of any kind, to the fullest extent the law allows. The developer does not
        promise that it will be error-free, uninterrupted, or that its information is accurate.</p>

      <h2>Limitation of liability</h2>
      <p>To the fullest extent the law allows, the developer is not liable for any indirect, incidental or consequential damages, or
        for any decision you make based on OnePulse. Nothing here limits rights you have under the law that cannot be limited.</p>

      <h2>Changes</h2>
      <p>These terms may be updated; the new version will be posted here with a new date. Using OnePulse after a change means you accept
        it.</p>

      <h2>Contact</h2>
      <p>See <a href="/onepulse/support">Support</a>.</p>
    </DocPage>
  )
}
