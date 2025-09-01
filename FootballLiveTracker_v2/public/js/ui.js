export const UI = {
  initFilters(){
    const seasonSel = document.getElementById('seasonSelect');
    const cur = new Date().getFullYear();
    for(let i=0;i<7;i++){ const y = cur - i; seasonSel.append(new Option(y, y)); }
    seasonSel.value = cur;
    // populate leagueSelect from fixed mapping (can be extended)
    const leagues = { '71':'Brasileirão Série A','128':'Argentina — Liga Profesional','291':'J1 League' };
    const leagueSel = document.getElementById('leagueSelect');
    leagueSel.innerHTML = '<option value="">Todos</option>'+Object.entries(leagues).map(([id,n])=>`<option value="${id}">${n}</option>`).join('');
  },
  applyFilters(){ this._filters = { season: Number(document.getElementById('seasonSelect').value), league: document.getElementById('leagueSelect').value }; },
  getFilterState(){ return this._filters || { season: new Date().getFullYear(), league: '' }; },
  setLastUpdate(ts){ document.getElementById('lastUpdate').textContent = `Atualizado: ${new Date(ts).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}`; },
  setLiveCount(n){ document.getElementById('liveCount').textContent = `${n} ao vivo`; },
  showLoading(id, show){ document.getElementById(id).hidden = !show; },
  showError(id, show){ document.getElementById(id).hidden = !show; },
  renderMatches(matches){
    const ul = document.getElementById('matchesList'); ul.innerHTML='';
    for(const m of matches){
      const li = document.createElement('li'); li.className='match';
      li.innerHTML = `<div><strong>${m.teams.home.name}</strong> ${m.goals.home ?? 0} x ${m.goals.away ?? 0} <strong>${m.teams.away.name}</strong><div class="muted">${m.league.name} — ${m.league.country}</div></div><div class="timer">${m.fixture.status.elapsed || 0}'</div>`;
      ul.appendChild(li);
    }
  },
  updateMatchStats(fixtureId, stats){ /* Placeholder - stats applied if available */ },
  renderReferees(rows){
    const wrap = document.getElementById('refereesPanel'); wrap.innerHTML='';
    for(const r of rows){
      const d = document.createElement('div'); d.className='card';
      d.innerHTML = `<strong>${r.referee}</strong><div class="muted small">${r.count} jogos • Am:${(r.avgYellow||0).toFixed(2)} Vm:${(r.avgRed||0).toFixed(2)} F:${(r.avgFouls||0).toFixed(2)}</div>`;
      wrap.appendChild(d);
    }
  },
  computeAggregatesPlaceholder(){
    // simple placeholder
    return null;
  },
  renderAggregates(agg){ const el=document.getElementById('leagueAggregates'); el.innerHTML = agg ? JSON.stringify(agg) : '<p class="muted small">Sem dados suficientes ainda.</p>'; }
};