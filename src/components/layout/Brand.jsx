import './Brand.css';

/** Logo mark plus wordmark. The mark's drop uses the accent colour. */
export function Brand() {
  return (
    <a className="brand" href="#top">
      <svg viewBox="80 40 990 985" aria-hidden="true">
        <path fill="currentColor" d="M172 150C200 84 390 48 580 48C770 48 960 84 990 150Q950 176 910 184C820 142 700 125 580 125C460 125 340 142 255 184Q215 176 172 150Z" />
        <path fill="currentColor" d="M172 166L255 196C340 222 430 255 478 320C515 390 548 560 563 775C540 670 522 520 500 432C470 392 430 378 385 378C335 380 312 460 312 560C312 690 400 800 513.5 843.5A87 87 0 1 0 636.5 843.5C730 838 830 790 900 700L1055 695C990 880 800 1015 575 1015C330 1015 110 830 95 600C90 480 120 360 172 292Z" />
        <path fill="currentColor" d="M990 166L910 196C830 222 740 255 695 310C660 380 628 540 598 775C612 660 645 520 662 440C675 398 705 388 770 384C880 378 985 350 990 300Z" />
        <path style={{ fill: 'var(--accent)' }} d="M578 845C600 865 612 880 610 895C608 912 594 924 578 924C562 924 546 912 545 895C544 878 558 865 578 845Z" />
      </svg>
      <span>C<i>ur</i>cible</span>
    </a>
  );
}
