// Session gate: add a session number here to open it (also remove `unlocked:false`
// for that session in cohort-3/index.html so the card becomes clickable).
(function(){
  var UNLOCKED = [3, 4, 5, 6];
  var m = location.pathname.match(/session-(\d+)/);
  if (m && UNLOCKED.indexOf(parseInt(m[1], 10)) === -1) {
    document.documentElement.style.display = 'none';
    location.replace('../index.html');
  }
})();
