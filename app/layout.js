import "@fontsource/pixelify-sans/latin-700.css";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/space-grotesk/latin-700.css";
import "./styles.css";

export const metadata = {
  icons: { icon: "/hype-crashed.png", apple: "/hype-crashed.png" },
  title: "Hype Crashed — Independent Game Studio",
  description: "Meet Hype Crashed, the indie studio behind 10 Billion Apocalypse, a factory automation and survival strategy game."
};

import {email} from "./studio";

export default function Layout({children}) {
  return <html lang="en"><body>
    <header>
      <a className="brand" href="/"><img src="/hype-crashed.png" width="64" height="64" alt=""/>Hype Crashed</a>
      <nav>
        <a href="/#games">Games</a>
        <a href="/privacy">Privacy Policy</a>
        <a className="contact" href={'mailto:'+email}>
          <svg width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M1 1H19V15H1ZM1 2L10 9L19 2"/></svg>
          Contact</a>
      </nav>
    </header>
    {children}
    <footer><span>© 2026 Hype Crashed</span><a href="/privacy">Privacy Policy</a><a href={'mailto:'+email}>{email}</a></footer>
  </body></html>
}
