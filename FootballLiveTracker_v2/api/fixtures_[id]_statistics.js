export default async function handler(req, res) {
  const key = process.env.API_FOOTBALL_KEY;
  if(!key) return res.status(500).json({error:'API_FOOTBALL_KEY not set'});
  const { id } = req.query || {};
  if(!id) return res.status(400).json({error:'fixture id required'});
  try{
    const out = await fetch(`https://v3.football.api-sports.io/fixtures/statistics?fixture=${encodeURIComponent(id)}`, {
      headers: { 'x-apisports-key': key }
    });
    if(!out.ok) return res.status(out.status).end();
    const data = await out.json();
    return res.status(200).json(data.response);
  }catch(err){
    console.error(err);
    return res.status(500).json({error:err.message});
  }
}