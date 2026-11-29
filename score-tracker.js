(function(){
  var key = location.pathname.split('/').pop() || location.href.split('/').pop().split('?')[0];
  var ids = ['finalScore','scoreValue','scoreText','totalScore','scoreResult'];
  function extractScore(el, id) {
    var t = (el.textContent || el.innerText || '').trim();
    if (id === 'scoreText' || id === 'totalScore') {
      var m = t.match(/^(\d+)/); return m ? parseInt(m[1]) : null;
    }
    var n = parseFloat(t); return (!isNaN(n) && n > 0) ? n : null;
  }
  function observe() {
    ids.forEach(function(id) {
      var el = document.getElementById(id);
      if (!el) return;
      new MutationObserver(function() {
        var s = extractScore(el, id);
        if (s !== null && s > 0) {
          var scores = JSON.parse(localStorage.getItem('qScores') || '{}');
          scores[key] = s;
          localStorage.setItem('qScores', JSON.stringify(scores));
        }
      }).observe(el, {childList: true, characterData: true, subtree: true});
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', observe);
  else observe();
})();
