/* ==========================================================================
   Email contact links (header + sidebar)

   Clicking any mailto: link tries to open the visitor's mail client. If the
   page never loses focus shortly after the click, assume no mail client
   handled it and fall back to copying the address to the clipboard, with a
   toast notice shown for 5 seconds.
   ========================================================================== */

$(document).ready(function () {
  var TOAST_ID = "email-copied-toast";
  var hideTimer = null;

  function showToast(message) {
    var $toast = $("#" + TOAST_ID);
    if ($toast.length === 0) {
      $toast = $("<div>", { id: TOAST_ID });
      $("body").append($toast);
    }
    $toast.text(message).addClass("is-visible");

    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      $toast.removeClass("is-visible");
    }, 5000);
  }

  function copyEmail(email) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        function () {
          showToast("Email address copied to clipboard: " + email);
        },
        function () {
          legacyCopy(email);
        }
      );
    } else {
      legacyCopy(email);
    }
  }

  function legacyCopy(email) {
    var $temp = $("<textarea>")
      .val(email)
      .css({ position: "fixed", top: 0, left: 0, opacity: 0 })
      .appendTo("body");
    $temp[0].select();

    var copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (e) {
      copied = false;
    }
    $temp.remove();

    showToast(
      copied
        ? "Email address copied to clipboard: " + email
        : "Could not copy automatically. Email address: " + email
    );
  }

  $(document).on("click", 'a[href^="mailto:"]', function (event) {
    var email = $(this).attr("href").replace(/^mailto:/, "").split("?")[0];
    var openedMailClient = false;

    var onBlur = function () {
      openedMailClient = true;
    };
    $(window).one("blur", onBlur);

    setTimeout(function () {
      $(window).off("blur", onBlur);
      if (!openedMailClient && document.hasFocus()) {
        copyEmail(email);
      }
    }, 600);
  });
});
