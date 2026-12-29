/* =========================================================
   MENU — LE TEXTE ARRIVE PAR LE HAUT OU PAR LE BAS
========================================================= */

(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('#menu [data-go]').forEach(button => {
    const text = button.textContent.trim();

    button.innerHTML = `
      <span class="roll">
        <span>${text}</span>
        <span class="copy" aria-hidden="true">${text}</span>
      </span>`;

    const [main, copy] = button.querySelectorAll('.roll span');
    let mainAnim = null;
    let copyAnim = null;

    const options = {
      duration: reducedMotion ? 0 : 500,
      easing: 'cubic-bezier(.76, 0, .24, 1)',
      fill: 'forwards'
    };

    const run = (mainFrom, mainTo, copyFrom, copyTo) => {
      mainAnim?.cancel();
      copyAnim?.cancel();

      mainAnim = main.animate(
        [
          { transform: `translateY(${mainFrom}%)` },
          { transform: `translateY(${mainTo}%)` }
        ],
        options
      );

      copyAnim = copy.animate(
        [
          { transform: `translateY(${copyFrom}%)` },
          { transform: `translateY(${copyTo}%)` }
        ],
        options
      );
    };

    /* -1 : le curseur passe par le haut, 1 : par le bas */
    const side = e => {
      const box = button.getBoundingClientRect();
      return e.clientY < box.top + box.height / 2 ? -1 : 1;
    };

    const enter = direction => run(0, -direction * 100, direction * 100, 0);
    const leave = direction => run(-direction * 100, 0, 0, direction * 100);

    button.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'touch') enter(side(e));
    });

    button.addEventListener('pointerleave', e => {
      if (e.pointerType !== 'touch') leave(side(e));
    });

    /* Navigation au clavier */
    button.addEventListener('focus', () => {
      if (document.body.classList.contains('kb')) enter(1);
    });

    button.addEventListener('blur', () => {
      if (document.body.classList.contains('kb')) leave(-1);
    });
  });
})();
