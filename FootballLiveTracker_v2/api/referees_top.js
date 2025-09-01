async function aggregateByRef(fixtures, lookback=20){
  const map = new Map();
  for(const fx of fixtures){
    const ref = fx.fixture.referee || 'Indefinido';
    if(ref==='Indefinido') continue;
    if(!map.has(ref)) map.set(ref, []);
    map.get(ref).push(fx);
  }
  const rows = [];
  for(const [ref, arr] of map){
    const slice = arr.slice(-lookback);
    let y=0,r=0,f=0;
    for(const fx of slice){
      // try to read events if available; else leave zeros
      const events = fx.events || [];
      y += events.filter(e=>e.type==='Card' && e.detail==='Yellow Card').length;
      r += events.filter(e=>e.type==='Card' && e.detail==='Red Card').length;
    }
    const count = slice.length;
    rows.push({referee:ref, count, avgYellow: count? y/count:0, avgRed: count? r/count:0, avgFouls:0, rigidity: (count? y/count + (r/count)*2:0)});
  }
  return rows.sort((a,b)=>b.rigidity - a.rigidity).slice(0,30);
}

export default async function handler(req,res){
  const key = process.env.API_FOOTBALL_KEY;
  if(!key) return res.status(500).json({error:'API_FOOTBALL_KEY not set'});
  try{
    const { league, season } = req.query;
    const url = `https://v3.football.api-sports.io/fixtures${league?`?league=${encodeURIComponent(league)}&season=${encodeURIComponent(season||new Date().getFullYear())}`:'?season=' + (season||new Date().getFullYear())}`;
    const out = await fetch(url, { headers:{ 'x-apisports-key': key }});
    if(!out.ok) return res.status(out.status).end();
    const data = await out.json();
    const rows = await aggregateByRef(data.response || []);
    return res.status(200).json(rows);
  }catch(err){ console.error(err); return res.status(500).json({error:err.message}); }
}