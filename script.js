const data = window.RACESHED_DATA;

document.getElementById('playerCount').textContent = data.players.length;
document.getElementById('completedRaceCount').textContent = data.completedRaceCount;
document.getElementById('selectedRace').textContent = data.selectedRace || 'TBD';

document.getElementById('recentRaceTitle').textContent = data.recentRaceName
  ? `${data.recentRaceName} Results`
  : 'Recent Results';

const standingsBody = document.getElementById('standingsBody');
data.standings.forEach((row) => {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${row.rank}</td>
    <td><strong>${row.player}</strong></td>
    <td>${row.points}</td>
    <td>${row.wins}</td>
    <td>${row.racesEntered}</td>
    <td>${row.avg}</td>
    <td>${row.best}</td>
  `;
  standingsBody.appendChild(tr);
});

const recentBody = document.getElementById('recentBody');
if (data.recentResults.length === 0) {
  const tr = document.createElement('tr');
  tr.innerHTML = `<td colspan="4">No scored race results yet.</td>`;
  recentBody.appendChild(tr);
} else {
  data.recentResults.forEach((row) => {
    const picks = row.picks.filter(Boolean).map((p) => `#${p}`).join(' • ') || '—';
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.rank}</td>
      <td><strong>${row.player}</strong></td>
      <td>${picks}</td>
      <td>${row.total}</td>
    `;
    recentBody.appendChild(tr);
  });
}

const rulesList = document.getElementById('rulesList');
data.rules.forEach((rule) => {
  const li = document.createElement('li');
  li.textContent = rule;
  rulesList.appendChild(li);
});

const playersChips = document.getElementById('playersChips');
data.players.forEach((player) => {
  const span = document.createElement('span');
  span.className = 'chip';
  span.textContent = player;
  playersChips.appendChild(span);
});

const scheduleList = document.getElementById('scheduleList');
data.schedule.forEach((race) => {
  const item = document.createElement('div');
  const isSelected = race.raceNo === data.selectedRaceNo;
  const isComplete = race.raceNo <= data.recentRaceNo;
  item.className = `schedule-item ${isSelected ? 'selected' : ''}`;
  item.innerHTML = `
    <div>
      <strong>${race.raceNo}. ${race.race}</strong>
      <p>${race.date} • ${race.tv}</p>
    </div>
    <span class="status ${isSelected ? 'next' : isComplete ? 'done' : ''}">
      ${isSelected ? 'Next Up' : isComplete ? 'Scored' : 'Upcoming'}
    </span>
  `;
  scheduleList.appendChild(item);
});
