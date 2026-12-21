document.documentElement.classList.add('ready');

(function () {
  var loe = new URLSearchParams(location.search).get('loendur') === 'ei' ? 'get' : 'hit';
  fetch('https://countapi.mileshilliard.com/api/v1/' + loe + '/maarja-veebileht-vercel-app-kylastused')
    .then(function (r) { return r.ok ? r.json() : { value: 0 }; })
    .then(function (d) {
      var e = document.getElementById('kylastajateArv');
      if (e && d) e.textContent = (d.value !== undefined ? d.value : (d.count !== undefined ? d.count : '0'));
    })
    .catch(function () {
      var e = document.getElementById('kylastajateArv');
      if (e) e.textContent = '—';
    });
})();
