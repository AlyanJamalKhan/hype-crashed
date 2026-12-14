import {email} from "../studio";
export const metadata = {
  title: "Privacy Policy — Hype Crashed",
  description: "How Hype Crashed handles website visits, local saves, diagnostics and mobile ads."
};

export default function Privacy(){
  return <main className="policy">
    <h1>Privacy Policy</h1>
    <strong>Updated December 14, 2026</strong>
    <p>This policy covers the Hype Crashed website, the offline version of 10 Billion Apocalypse and our ad-supported mobile games.</p>
    <h2>Website and email</h2>
    <p>Our site uses no advertising, analytics scripts or tracking cookies. The hosting provider may process technical request information such as your IP address and browser type to deliver and secure the site.</p>
    <p>If you email us, we use your address and the information you send to respond and handle your request. Please leave sensitive personal information out of bug reports.</p>
    <h2>10 Billion Apocalypse</h2>
    <p>The offline version stores your progress on your device. We don’t receive your saves. You can remove them by deleting the local save files. Back up any progress you want to keep first.</p>
    <h2>Google Play diagnostics</h2>
    <p>For our Android games, we use Google Play’s built-in statistics and diagnostic reports to find crashes, freezes and performance issues. Reports can include the app version, device model, Android version and technical error details. We don’t add a separate analytics service.</p>
    <p>You can review usage and diagnostics settings on your Android device. Learn more about <a href="https://support.google.com/googleplay/android-developer/answer/9859174">Google Play crash reports</a> and <a href="https://policies.google.com/privacy">Google’s privacy policy</a>.</p>
    <h2>Ads in mobile games</h2>
    <p>We use Unity Ads to fund our ad-supported mobile games. Unity and its advertising partners may process device and advertising identifiers, IP address, approximate location, device information and ad interactions to deliver and measure ads, prevent fraud and personalize ads where permitted.</p>
    <p>Use the privacy icon in a Unity ad, where available, or your device’s advertising settings to manage personalization. You may still see contextual ads. See <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy">Unity’s player privacy policy</a> and <a href="https://unity.com/legal/game-player-and-app-user-privacy-faq">privacy choices</a>.</p>
    <h2>Retention and your choices</h2>
    <p>Local saves remain under your control. Google and Unity describe how they store and retain information in their policies linked above. For data held by those providers, use their privacy controls to submit a request.</p>
    <p>To ask about information we hold, request access, correction or deletion, or raise a concern about a child’s privacy, email <a href={'mailto:'+email}>{email}</a>. Include the game name and platform if relevant.</p>
    <p>We’ll post changes to this policy here and update the date above.</p>
    <a href="/">← Back to the studio</a>
  </main>
}
