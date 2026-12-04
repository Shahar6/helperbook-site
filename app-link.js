/*
 * "Get the app" on the home page, tools and guides. Runs only in your browser and sends nothing.
 *
 * Until HelperBook is live on the App Store, APP_STORE_ID stays empty and the pages say
 * "Coming soon to the App Store". AT LAUNCH: put the app's Apple ID here (App Store Connect →
 * the app → App Information → Apple ID; digits only, e.g. '6751234567'), commit and push. Every
 * page then shows a link to https://apps.apple.com/app/id<APP_STORE_ID>.
 */
var APP_STORE_ID = '';

(function () {
  'use strict';
  if (!/^\d+$/.test(APP_STORE_ID)) return;
  var spots = document.querySelectorAll('[data-get-app]');
  for (var i = 0; i < spots.length; i++) {
    var a = document.createElement('a');
    a.href = 'https://apps.apple.com/app/id' + APP_STORE_ID;
    a.className = 'get-app';
    a.textContent = 'Get HelperBook on the App Store';
    spots[i].replaceChildren(a);
  }
})();
