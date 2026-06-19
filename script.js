document.addEventListener('DOMContentLoaded', function () {
  var pills = document.querySelectorAll('.day-pill');
  var panes = document.querySelectorAll('.day-pane');

  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      var target = pill.getAttribute('data-day');

      pills.forEach(function (p) { p.classList.remove('active'); });
      panes.forEach(function (p) { p.classList.remove('active'); });

      pill.classList.add('active');
      document.getElementById(target).classList.add('active');

      pill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      window.scrollTo({ top: document.getElementById('daynav').offsetTop, behavior: 'smooth' });
    });
  });
});
