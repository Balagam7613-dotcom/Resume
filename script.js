// Small helpers for resume page: copy email and print
document.addEventListener('DOMContentLoaded', function () {
  var copyBtn = document.getElementById('copyEmail');
  var emailEl = document.getElementById('email');
  var printBtn = document.getElementById('printBtn');

  if (copyBtn && emailEl) {
    copyBtn.addEventListener('click', function () {
      var text = emailEl.textContent.trim();
      if (!navigator.clipboard) {
        // fallback
        var ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        copyBtn.textContent = 'Copied';
        setTimeout(function(){ copyBtn.textContent = 'Copy'; }, 1500);
        return;
      }
      navigator.clipboard.writeText(text).then(function () {
        copyBtn.textContent = 'Copied';
        setTimeout(function () { copyBtn.textContent = 'Copy'; }, 1500);
      });
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', function () { window.print(); });
  }
});
