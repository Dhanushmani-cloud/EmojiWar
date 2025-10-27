import React, { useEffect, useState } from 'react'


return (
<div className="wrap">
<h1>Emoji Battle</h1>


<section className="picker">
<h2>Choose your fighter</h2>
<div className="emoji-row">
{EMOJIS.map(e=> (
<button
key={e}
className={`emo ${e===playerEmoji? 'selected':''}`}
onClick={()=>setPlayerEmoji(e)}
>{e}</button>
))}
</div>
<div className="stats">
<div><strong>Emoji:</strong> <span className="big">{playerEmoji}</span></div>
<div><strong>Attack:</strong> {playerStats.attack}</div>
<div><strong>Defense:</strong> {playerStats.defense}</div>
<div><strong>Health:</strong> {playerStats.health}</div>
</div>
</section>


<section className="battle">
<h2>Battle</h2>
<div className="controls">
<button onClick={fetchOpponent}>Find Opponent</button>
<button onClick={startBattle} disabled={running || !opponent}>Start Battle</button>
<button onClick={reset}>Reset</button>
</div>


<div className="opponent-card">
{opponent ? (
<div>
<div className="opp-emoji">{opponent.emoji}</div>
<div>{opponent.name}</div>
<div>ATK {opponent.attack} · DEF {opponent.defense} · HP {opponent.health}</div>
</div>
) : <div className="muted">No opponent yet</div>}
</div>


<div className="log">
<h3>Battle Log</h3>
<div className="log-body">
{log.length===0 ? <div className="muted">Nothing yet</div> : log.map((l,i)=>(<div key={i}>{l}</div>))}
</div>
</div>
</section>


<footer className="footer">Built with ❤️ — pick an emoji and have fun!</footer>
</div>
)
}