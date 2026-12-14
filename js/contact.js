/*  contact.js — hands a finished message to the visitor's mail client.

    There is no server behind this site, so there is nothing to POST to. This
    takes the four fields, validates them with the browser's own constraint
    API, and builds a mailto: URL with the subject and body already written.

    The address is NOT stored here. It is read from the href of
    #contact-address on the page, so the address exists in exactly one place
    in the whole site and changing it there changes everything.

    If this file is deleted or JS is off, the form simply does nothing and the
    printed address below it still works. That is the intended failure mode.  */

(function () {
  'use strict';

  var form = document.getElementById('form');
  var status = document.getElementById('form-status');
  var addressLink = document.getElementById('contact-address');
  if (!form || !addressLink) { return; }

  /* Pull the address out of the one place it is written. */
  var address = (addressLink.getAttribute('href') || '').replace(/^mailto:/, '');
  if (!address) { return; }

  function say(message, kind) {
    if (!status) { return; }
    status.textContent = message;
    status.setAttribute('data-kind', kind || '');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    /*  Honeypot: a real visitor never sees this field, so anything in it
        means a bot. Say nothing useful and stop.                          */
    var trap = form.elements.website;
    if (trap && trap.value) { return; }

    /*  novalidate is set on the form so this fires at a moment we choose
        rather than mid-typing; the browser still does the checking.       */
    if (!form.checkValidity()) {
      form.reportValidity();
      say('Fill in your name, a valid email and a message.', 'error');
      return;
    }

    var name = form.elements.name.value.trim();
    var from = form.elements.email.value.trim();
    var subject = form.elements.subject.value.trim();
    var message = form.elements.message.value.trim();

    if (!subject) { subject = 'Website enquiry from ' + name; }

    /*  The sender's own address goes in the body as well. Whatever client
        opens this will send from their default account, which is not always
        the address they typed, and the reply has to go somewhere.         */
    var body = message + '\n\n--\n' + name + '\n' + from + '\n';

    /*  The address is NOT percent-encoded. RFC 6068 allows "@" literally in a
        mailto: addr-spec, and some clients choke on "%40". The subject and
        body are encoded, because they are arbitrary text.                  */
    var url = 'mailto:' + address
            + '?subject=' + encodeURIComponent(subject)
            + '&body=' + encodeURIComponent(body);

    /*  mailto: is silent when it fails — no error, no event, nothing. So the
        page says what it just tried to do and repeats the address, instead of
        leaving someone staring at a form that looks like it did nothing.   */
    say('Opening your mail app with this message addressed to ' + address
        + '. If nothing happened, write to that address directly.', 'ok');

    window.location.href = url;
  });
}());
