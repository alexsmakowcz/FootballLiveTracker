export default async function handler(req, res){
  const key = process.env.API_FOOTBALL_KEY;
  if(!key) return res.status(500).json({error:'API_FOOTBALL_KEY not set'});
  const country = req.query.country || '';
  try{
    const out = await fetch(`https://v3.football.api-sports.io/leagues?country=${encodeURIComponent(country)}`, {
      headers:{ 'x-apisports-key': key }
    });
    if(!out.ok) return res.status(out.status).end();
    const data = await out.json();
    return res.status(200).json(data.response);
  }catch(err){ console.error(err); return res.status(500).json({error:err.message}); }
}