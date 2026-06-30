/* =========================================================
   NayePankh Impact Dashboard — script.js
   Renders KPI cards, charts and insight list from embedded DATA.
   ========================================================= */

const DATA = {"months_order": ["Jul 2025", "Aug 2025", "Sep 2025", "Oct 2025", "Nov 2025", "Dec 2025", "Jan 2026", "Feb 2026", "Mar 2026", "Apr 2026", "May 2026", "Jun 2026"], "monthly": {"month": ["Jul 2025", "Aug 2025", "Sep 2025", "Oct 2025", "Nov 2025", "Dec 2025", "Jan 2026", "Feb 2026", "Mar 2026", "Apr 2026", "May 2026", "Jun 2026"], "meals_served": [8866, 8465, 9797, 10414, 10504, 11267, 12081, 12461, 10356, 10795, 13355, 13767], "sanitary_kits_distributed": [3006, 2761, 3440, 3362, 3686, 4026, 3829, 4119, 3511, 3716, 4557, 4541], "clothes_distributed": [1980, 1821, 2313, 2326, 2437, 2610, 2614, 2880, 2231, 2473, 3088, 2975], "children_tutored": [751, 702, 825, 802, 905, 971, 1008, 977, 865, 907, 1114, 1161], "active_volunteers": [403, 349, 418, 466, 486, 494, 511, 559, 438, 484, 607, 605], "new_instagram_followers": [4246, 4635, 4786, 5608, 5347, 5448, 5870, 5796, 6044, 6535, 6966, 7121], "donations_inr": [224157, 206528, 248064, 241377, 271407, 282730, 273068, 307654, 271553, 267443, 321412, 352921], "new_interns_onboarded": [57, 62, 62, 67, 73, 73, 72, 79, 84, 84, 86, 87]}, "city": {"city": ["Kanpur", "Lucknow", "Delhi NCR", "Prayagraj", "Varanasi"], "meals_served": [44680, 29387, 26611, 17023, 14427], "sanitary_kits_distributed": [15185, 9739, 8763, 5866, 5001], "clothes_distributed": [10204, 6349, 6002, 3847, 3346], "children_tutored": [3762, 2421, 2192, 1416, 1197], "active_volunteers": [1949, 1276, 1198, 754, 643], "new_instagram_followers": [23073, 15541, 13674, 8681, 7433], "donations_inr": [1134370, 724120, 626618, 418853, 364353], "new_interns_onboarded": [312, 193, 172, 115, 94]}, "totals": {"meals_served": 132128, "sanitary_kits_distributed": 44554, "clothes_distributed": 29748, "children_tutored": 10988, "active_volunteers": 5820, "new_instagram_followers": 68402, "donations_inr": 3268314, "new_interns_onboarded": 886}, "donation_growth_pct": 38.8, "follower_growth_pct": 50.9, "intern_first3": 181, "intern_last3": 257, "meals_per_1k": 40.4, "corr_volunteers_meals": 0.98};

const palette = {
  primary: '#234E70',
  accent:  '#B5652E',
  teal:    '#3C7A6A',
  rose:    '#9B4F58',
  sand:    '#9C8A5E',
  gridLine:'#E2E0D8'
};

Chart.defaults.font.family = "'Manrope', system-ui, sans-serif";
Chart.defaults.color = '#525B62';
Chart.defaults.font.size = 11;

function renderKPIs(){
  const totals = DATA.totals;
  const kpis = [
    { label: 'Meals served (12mo)', value: totals.meals_served.toLocaleString('en-IN') },
    { label: 'Sanitary kits distributed', value: totals.sanitary_kits_distributed.toLocaleString('en-IN') },
    { label: 'Children tutored', value: totals.children_tutored.toLocaleString('en-IN') },
    { label: 'Donations raised', value: '\u20B9' + (Math.round(totals.donations_inr / 100000 * 10) / 10) + 'L',
      delta: '+' + DATA.donation_growth_pct + '% vs. first quarter' },
    { label: 'New interns onboarded', value: totals.new_interns_onboarded,
      delta: DATA.intern_first3 + ' \u2192 ' + DATA.intern_last3 + ' per quarter' },
    { label: 'Meals per \u20B91,000 donated', value: DATA.meals_per_1k, delta: 'cost-efficiency proxy' },
  ];

  const row = document.getElementById('kpiRow');
  kpis.forEach(k => {
    const div = document.createElement('div');
    div.className = 'kpi';
    div.innerHTML = `
      <dt>${k.label}</dt>
      <dd>${k.value}</dd>
      ${k.delta ? `<span class="delta">${k.delta}</span>` : ''}
    `;
    row.appendChild(div);
  });
}

function baseGrid(){
  return { color: palette.gridLine, drawTicks: false };
}

function renderTrendChart(){
  new Chart(document.getElementById('trendChart'), {
    type: 'line',
    data: {
      labels: DATA.months_order,
      datasets: [
        { label: 'Meals served', data: DATA.monthly.meals_served, borderColor: palette.primary, backgroundColor: palette.primary, tension: .3, pointRadius: 2, borderWidth: 2 },
        { label: 'Sanitary kits', data: DATA.monthly.sanitary_kits_distributed, borderColor: palette.rose, backgroundColor: palette.rose, tension: .3, pointRadius: 2, borderWidth: 2 },
        { label: 'Clothes distributed', data: DATA.monthly.clothes_distributed, borderColor: palette.sand, backgroundColor: palette.sand, tension: .3, pointRadius: 2, borderWidth: 2 },
        { label: 'Children tutored', data: DATA.monthly.children_tutored, borderColor: palette.teal, backgroundColor: palette.teal, tension: .3, pointRadius: 2, borderWidth: 2 },
      ]
    },
    options: {
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { boxWidth: 9, padding: 14 } } },
      scales: {
        x: { grid: { display: false } },
        y: { grid: baseGrid() }
      }
    }
  });
}

function renderDonVolChart(){
  new Chart(document.getElementById('donVolChart'), {
    data: {
      labels: DATA.months_order,
      datasets: [
        { type: 'bar', label: 'Donations (\u20B9)', data: DATA.monthly.donations_inr, backgroundColor: '#B5652E66', borderRadius: 3, yAxisID: 'y' },
        { type: 'line', label: 'Active volunteers', data: DATA.monthly.active_volunteers, borderColor: palette.primary, backgroundColor: palette.primary, yAxisID: 'y1', tension: .3, pointRadius: 2, borderWidth: 2 }
      ]
    },
    options: {
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { boxWidth: 9, padding: 14 } } },
      scales: {
        x: { grid: { display: false } },
        y: { position: 'left', grid: baseGrid(), title: { display: true, text: '\u20B9 INR', font: { size: 10.5 } } },
        y1: { position: 'right', grid: { drawOnChartArea: false }, title: { display: true, text: 'Volunteers', font: { size: 10.5 } } }
      }
    }
  });
}

function renderCityChart(){
  new Chart(document.getElementById('cityChart'), {
    type: 'bar',
    data: {
      labels: DATA.city.city,
      datasets: [{
        label: 'Meals served',
        data: DATA.city.meals_served,
        backgroundColor: [palette.primary, palette.accent, palette.teal, palette.rose, palette.sand],
        borderRadius: 3,
        maxBarThickness: 22
      }]
    },
    options: {
      maintainAspectRatio: false,
      indexAxis: 'y',
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: baseGrid() },
        y: { grid: { display: false } }
      }
    }
  });
}

function renderMixChart(){
  const totals = DATA.totals;
  new Chart(document.getElementById('mixChart'), {
    type: 'doughnut',
    data: {
      labels: ['Meals', 'Sanitary kits', 'Clothes', 'Children tutored'],
      datasets: [{
        data: [totals.meals_served, totals.sanitary_kits_distributed, totals.clothes_distributed, totals.children_tutored],
        backgroundColor: [palette.primary, palette.accent, palette.teal, palette.rose],
        borderColor: '#fff',
        borderWidth: 2
      }]
    },
    options: {
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: { legend: { position: 'bottom', labels: { boxWidth: 9, padding: 12 } } }
    }
  });
}

function renderSocialChart(){
  new Chart(document.getElementById('socialChart'), {
    type: 'line',
    data: {
      labels: DATA.months_order,
      datasets: [
        { label: 'New Instagram followers', data: DATA.monthly.new_instagram_followers, borderColor: palette.rose, backgroundColor: palette.rose, tension: .3, pointRadius: 2, borderWidth: 2, yAxisID: 'y' },
        { label: 'New interns onboarded', data: DATA.monthly.new_interns_onboarded, borderColor: palette.teal, backgroundColor: palette.teal, tension: .3, pointRadius: 2, borderWidth: 2, yAxisID: 'y1' },
      ]
    },
    options: {
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { boxWidth: 9, padding: 14 } } },
      scales: {
        x: { grid: { display: false } },
        y: { position: 'left', grid: baseGrid() },
        y1: { position: 'right', grid: { drawOnChartArea: false } }
      }
    }
  });
}

function renderInsights(){
  document.getElementById('corrInline').textContent = DATA.corr_volunteers_meals;

  const insights = [
    `Active volunteers and meals served move almost in lock-step (correlation \u2248 <strong>${DATA.corr_volunteers_meals}</strong>) \u2014 volunteer recruitment is the single biggest lever on programme delivery, more than donations alone.`,
    `Donations grew <strong>${DATA.donation_growth_pct}%</strong> from the first to the last quarter, while Instagram followers grew <strong>${DATA.follower_growth_pct}%</strong> \u2014 social reach is outpacing donation growth, suggesting it isn't yet being converted into funding at full potential.`,
    `Both March and April dip across nearly every metric, coinciding with college exam season \u2014 a sign that volunteer availability (mostly students) is seasonal and worth planning around, e.g. an "exam-season standby" volunteer pool.`,
    `Kanpur alone accounts for roughly a third of total meals served, with Delhi NCR and Lucknow next \u2014 a tiered city strategy (anchor / growth / emerging) would help target fundraising and volunteer drives more precisely.`,
    `New intern onboarding kept climbing even in slower programme months \u2014 the pipeline is resilient, but isn't yet tracked against programme need, so some teams may be over- or under-staffed relative to demand.`,
    `At the current pace, every \u20B91,000 donated funds about <strong>${DATA.meals_per_1k} meals</strong> \u2014 publishing this "impact per rupee" figure on the donation page could make appeals more persuasive and transparent.`
  ];

  const list = document.getElementById('insightsList');
  insights.forEach(text => {
    const li = document.createElement('li');
    li.innerHTML = text;
    list.appendChild(li);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderKPIs();
  renderTrendChart();
  renderDonVolChart();
  renderCityChart();
  renderMixChart();
  renderSocialChart();
  renderInsights();
});
