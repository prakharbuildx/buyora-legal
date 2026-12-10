// Puts the right install steps first: iPhone/iPad (iPadOS reports itself
// as a Mac, so a Mac with a touch screen counts as an iPad) or Android.
// Without this script, or on a computer, both sections show.
(function () {
  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/.test(ua) ||
    (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = !ios && /Android/i.test(ua);
  var root = document.documentElement;
  if (ios) root.className += ' is-ios';
  else if (android) root.className += ' is-android';
})();
