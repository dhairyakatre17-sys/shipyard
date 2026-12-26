export function Hero() {
  return <section className="hero">
    <div className="hero-copy"><span className="hero-kicker"><i /> FIELD SUPPLY / 001</span><h1>Gear for the<br/>waterline.</h1><p>Purposeful essentials for days on the water and wherever the shore takes you.</p><a className="hero-link" href="#catalog">Explore the catalog <span aria-hidden="true">↓</span></a></div>
    <svg className="hero-art" viewBox="0 0 560 300" aria-hidden="true">
      <defs><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#a9c8bd" strokeOpacity=".16"/></pattern></defs>
      <rect width="560" height="300" fill="url(#grid)"/><circle cx="378" cy="95" r="46" fill="#e89b68"/><circle cx="378" cy="95" r="56" stroke="#e89b68" strokeOpacity=".42" fill="none"/>
      <g fill="none" stroke="#a9c8bd" strokeOpacity=".42">{[0,10,23,36,50,64,79,94].map(y => <path key={y} transform={"translate(0 "+y+")"} d="M0 191Q53 172 107 192T215 192T323 192T431 192T560 192"/>)}</g>
      <g stroke="#123c3a" strokeWidth="3" strokeLinejoin="round"><path d="M246 38V183" stroke="#f5e9ce" strokeWidth="5"/><path d="M237 47 L157 163 L237 163Z" fill="#f3e6ca"/><path d="M255 52 L333 164 L255 164Z" fill="#c1d6c6"/><path d="M230 67L178 151H230 M262 76L316 153H262" fill="none" stroke="#809f90" strokeWidth="2"/><path d="M138 175 Q241 187 347 173 L320 199 Q235 214 164 198Z" fill="#e69a67"/><path d="M151 184Q242 198 333 183" fill="none"/></g>
      <g fill="#b6cdbf" fontFamily="monospace" fontSize="10" letterSpacing="2"><text x="19" y="24">SY / 01</text><text x="437" y="286">COAST SERIES</text></g>
    </svg>
  </section>;
}
