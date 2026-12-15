/*  project.js — one job: send the back link to the same filtered view the
    visitor came from. A visitor who filtered the shelf to "produced" and
    clicked in should land back on that filter, not on everything.

    Revised 15 Dec 2026. It used to do a second job as well: read ?role= and
    set data-lead on .blocks so the matching evidence block sorted first. The
    project pages were reduced to a clip, a logline and the role on that date,
    so there is only one block order now and nothing to sort. Worth knowing:
    the old version bailed out early when .blocks was missing, which would have
    taken the back link with it.                                             */

(function () {
  'use strict';

  var m = /[?&]role=([a-z]+)/.exec(window.location.search);
  var role = m ? m[1] : null;
  if (!role || ['directed', 'produced', 'written'].indexOf(role) === -1) return;

  var back = document.querySelector('[data-back]');
  if (back) {
    back.setAttribute('href', back.getAttribute('href').split('#')[0] + '#role=' + role);
  }
}());
