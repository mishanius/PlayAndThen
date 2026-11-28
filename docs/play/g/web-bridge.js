/* The web stand-in for the app's window.Android bridge, on the /play/ pages only.
   The games take file:///android_asset paths when the user agent says Android, so inside this frame it reads as a
   plain browser. No storage, no cookies, no network beyond the game's own files. */
(function () {
  try { Object.defineProperty(navigator, 'userAgent', { get: function () { return 'Mozilla/5.0 (PlayAndThen web)'; } }); } catch (e) {}
  function tell(type) { if (window.parent !== window) window.parent.postMessage({ pat: type }, '*'); }
  window.Android = {
    onStageResult: function () {},
    onGameCompleted: function () { tell('done'); },
    readAsset: function () { return null; } /* ponytail: no lip-sync data on the web, the mouth uses its 150 ms fallback */
  };
  window.addEventListener('message', function (e) {
    if (e.source === window.parent && e.data && e.data.pat === 'start' && window.initGame) window.initGame({ currentRound: 1, totalRounds: 1 });
  });
  window.addEventListener('DOMContentLoaded', function () { tell('ready'); });
})();
