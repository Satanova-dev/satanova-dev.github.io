/* ==========================================================
   Small script for the site. Two jobs:
   1. Projects page: open a screenshot bigger when clicked.
   2. CV page: "Print / Save as PDF" button.
   ========================================================== */
{
  // ---------- 1. Screenshot viewer ----------
  const viewer = document.getElementById('viewer');
  const viewerImg = document.getElementById('viewer-img');
  const closeBtn = document.getElementById('viewer-close');

  if (viewer && viewerImg) {
    document.querySelectorAll('.shot').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const small = btn.querySelector('img');
        viewerImg.src = btn.dataset.full;      // bigger image
        viewerImg.alt = small ? small.alt : '';
        viewerImg.classList.toggle('wide', btn.dataset.wide === 'yes'); // wide photos scroll on phones
        viewer.showModal();                    // Esc closes it automatically
      });
    });

    closeBtn.addEventListener('click', function () { viewer.close(); });

    // Click on the dark area around the picture also closes it
    viewer.addEventListener('click', function (e) {
      if (e.target === viewer) viewer.close();
    });
  }

  // ---------- 2. Print button on the CV page ----------
  const printBtn = document.getElementById('print-cv');
  if (printBtn) {
    printBtn.addEventListener('click', function () { window.print(); });
  }
}
