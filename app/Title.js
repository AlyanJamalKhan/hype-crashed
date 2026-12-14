// Each glyph occupies eight columns and ten rows on the same pixel grid.
const letters = {
  H:'M0 0h3v4h2V0h3v10H5V6H3v4H0Z',
  Y:'M0 0h3v4h2V0h3v5H7v1H6v1H5.5v3h-3V7H2V6H1V5H0Z',
  P:'M0 0h7v1h1v5H7v1H3v3H0ZM3 2v3h2V2Z',
  E:'M0 0h8v2.5H3V4h4v2H3v1.5h5V10H0Z',
  C:'M1 0h6v1h1v2.5H5v-1H3v5h2v-1h3V9H7v1H1V9H0V1h1Z',
  R:'M0 0h7v1h1v4H7v1H6v1h1v1h1v2H5V9H4V7H3v3H0ZM3 2v2.5h2V2Z',
  A:'M2 0h4v1h1v1h1v8H5V7H3v3H0V2h1V1h1ZM3 2.5V5h2V2.5Z',
  S:'M1 0h7v2.5H3V4h4v1h1v4H7v1H0V7.5h5V6H1V5H0V1h1Z',
  D:'M0 0h6v1h1v1h1v6H7v1H6v1H0ZM3 2.5v5h2v-5Z'
};

function Word({text,x,y,id}) {
  return <g transform={`translate(${x} ${y})`}>
    <defs><g id={id} fillRule="evenodd">{[...text].map((letter,i)=>
      <path key={i} d={letters[letter]} transform={`translate(${i*9.25} 0)`}/>)}</g></defs>
    <use href={'#'+id} stroke="#1b1037" strokeWidth="1.7" y="1.3"/>
    <use href={'#'+id} stroke="#1b1037" strokeWidth="1.7"/>
    <use href={'#'+id} fill={id==='topWord'?'#9483bb':'#b83d54'} y=".92"/>
    <use href={'#'+id} fill={id==='topWord'?'url(#cream)':'url(#gold)'}/>
  </g>
}

export default function Title(){
  return <h1 aria-label="Hype Crashed"><svg aria-hidden="true" viewBox="0 0 74 27" shapeRendering="crispEdges">
    <defs>
      <linearGradient id="cream" x2="0" y2="1"><stop stopColor="#fffef2"/><stop offset=".76" stopColor="#fff6dc"/><stop offset=".76" stopColor="#ffdfc2"/></linearGradient>
      <linearGradient id="gold" x2="0" y2="1"><stop stopColor="#ffe89a"/><stop offset=".12" stopColor="#ffdb68"/><stop offset=".12" stopColor="#ffc44a"/><stop offset=".68" stopColor="#ffad3e"/><stop offset=".68" stopColor="#ff8044"/></linearGradient>
      <path id="shine" d="M-2 0h1.5v-1H0v-1.5h.5V-1H1v1h1.5v.5H1v1H.5V3H0V1.5h-.5v-1H-2Z"/>
    </defs>
    <Word text="HYPE" x="19.125" y="1.5" id="topWord"/>
    <Word text="CRASHED" x="5.25" y="13.8" id="bottomWord"/>
    <g fill="#ffe187"><use href="#shine" x="12" y="7"/><use href="#shine" x="61" y="4"/></g>
    <g fill="#fff7dc"><use href="#shine" transform="translate(15 3) scale(.45)"/><use href="#shine" transform="translate(65 8) scale(.55)"/></g>
  </svg></h1>
}
