export default async function handler(req,res){
  const key = process.env.API_FOOTBALL_KEY;
  if(!key) return res.status(500).json({error:'API_FOOTBALL_KEY not set'});
  try{
    const { name, league, season } = req.query;
    if(!name) return res.status(400).json({error:'name required'});
    const url = `https://v3.football.api-sports.io/fixtures?referee=${encodeURIComponent(name)}&season=${encodeURIComponent(season||new Date().getFullYear())}${league?`&league=${encodeURIComponent(league)}`:''}`;
    const out = await fetch(url, { headers:{ 'x-apisports-key': key }});
    if(!out.ok) return res.status(out.status).end();
    const data = await out.json();
    // aggregate
    const fixtures = data.response || [];
    let y=0,r=0,count=0;
    for(const fx of fixtures.slice(-20)){
      const events = fx.events||[];
      y += events.filter(e=>e.type==='Card' && e.detail==='Yellow Card').length;
      r += events.filter(e=>e.type==='Card' && e.detail==='Red Card').length;
      count++;
    }
    return res.status(200).json({referee:name, count, avgYellow: count? y/count:0, avgRed: count? r/count:0, avgFouls:0, rigidity: (count? y/count + (r/count)*2:0)});
  }catch(err){ console.error(err); return res.status(500).json({error:err.message}); }
}