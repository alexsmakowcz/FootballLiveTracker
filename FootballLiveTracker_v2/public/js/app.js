import { API } from './api-client.js';
import { UI } from './ui.js';

const REFRESH = 30000;

function init(){ 
  UI.initFilters();
  bind();
  refreshAll();
  setInterval(refreshAll, REFRESH);
  document.getElementById('year').textContent = new Date().getFullYear();
}

function bind(){
  document.getElementById('menuToggle').addEventListener('click', ()=> document.getElementById('sidebar').classList.toggle('open'));
  document.getElementById('applyFilters').addEventListener('click', ()=> {
    UI.applyFilters();
    refreshAll();
  });
  document.getElementById('loadReferees').addEventListener('click', refreshReferees);
}

async function refreshAll(){
  UI.showLoading('matchesLoading', true);
  UI.showError('matchesError', false);
  try{
    const matches = await API.getLiveMatches();
    UI.renderMatches(matches);
    UI.setLiveCount(matches.length);
    UI.setLastUpdate(Date.now());
    // get stats for visible matches
    await Promise.all(matches.map(async m=>{
      try{
        const stats = await API.getFixtureStats(m.id);
        UI.updateMatchStats(m.id, stats);
      }catch(e){}
    }));
    const agg = UI.computeAggregatesPlaceholder();
    UI.renderAggregates(agg);
  }catch(e){
    console.error(e);
    UI.showError('matchesError', true);
  }finally{
    UI.showLoading('matchesLoading', false);
  }
}

async function refreshReferees(){
  UI.showLoading('refereesLoading', true);
  UI.showError('refereesError', false);
  try{
    const q = document.getElementById('refereeSearch').value.trim();
    let rows = [];
    if(q){
      const single = await API.searchReferee(q, UI.getFilterState());
      rows = [single];
    } else {
      rows = await API.topReferees(UI.getFilterState());
    }
    UI.renderReferees(rows);
  }catch(e){
    console.error(e);
    UI.showError('refereesError', true);
  }finally{
    UI.showLoading('refereesLoading', false);
  }
}

document.addEventListener('DOMContentLoaded', init);
