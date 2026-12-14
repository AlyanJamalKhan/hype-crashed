import Title from "./Title";

export default function Home(){
  return <main>
    <section className="hero">
      <div className="intro">
        <Title/>
        <p>Independent Game Studio</p>
        <a className="play" href="#games">
          <svg width="27" height="21" viewBox="0 0 18 14" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M3 1h12v1h1v2h1v4h1v5h-4v-1h-1v-2H5v2H4v1H0V8h1V4h1V2h1ZM4 4v1H3v2h1v1h2V7h1V5H6V4Zm7 2v2h2V6Zm2-2v2h2V4Z"/></svg>
          Our Games</a>
      </div>
      <a className="down" href="#games" aria-label="Scroll to games"><svg width="28" height="17" viewBox="0 0 14 8" fill="currentColor"><path d="M0 0h3v2h3v2h2V2h3V0h3v3h-3v2H9v2H5V5H3V3H0Z"/></svg></a>
    </section>
    <section id="games">
      <h2>Our Games</h2>
      <article>
        <img src="/outpost.webp" alt="An early outpost in the 10 Billion Apocalypse training campaign" width="1200" height="750"/>
        <div><strong>In development</strong>
        <h3>10 Billion Apocalypse</h3>
        <p>Ten billion infected. One outpost. Automate your factories, keep the walls supplied and reclaim a ruined planet, one district at a time.</p>
        <p>Single-player · Offline · Strategy</p></div>
      </article>
    </section>
  </main>
}
