export const API = {
  async getLiveMatches(){
    const res = await fetch('/api/fixtures/live');
    if(!res.ok) throw new Error('HTTP '+res.status);
    return res.json();
  },
  async getFixtureStats(fixtureId){
    const res = await fetch(`/api/fixtures/${fixtureId}/statistics`);
    if(!res.ok) throw new Error('HTTP '+res.status);
    return res.json();
  },
  async topReferees(filters){
    const qs = new URLSearchParams(filters || {}).toString();
    const res = await fetch(`/api/referees/top?${qs}`);
    if(!res.ok) throw new Error('HTTP '+res.status);
    return res.json();
  },
  async searchReferee(name, filters){
    const qs = new URLSearchParams({...filters, name}).toString();
    const res = await fetch(`/api/referees/search?${qs}`);
    if(!res.ok) throw new Error('HTTP '+res.status);
    return res.json();
  },
  async leaguesByCountry(country){
    const res = await fetch(`/api/leagues?country=${encodeURIComponent(country)}`);
    if(!res.ok) throw new Error('HTTP '+res.status);
    return res.json();
  }
};