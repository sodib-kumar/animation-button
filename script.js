const btn = document.querySelector('.btn');
const options = { duration: 1000, fill: 'both' };
const run = (selector, frames, extra) =>
  [...btn.querySelectorAll(selector)].map(el => {
    const a = el.animate(frames, { ...options, ...extra });
    a.pause();
    return a;
  });
const t = (...values) => values.map(transform => ({ transform }));

const animations = [
  // spin: 8deg -> 360deg, then move flush against the button
  ...run('.box', [
    { offset: 0,   transform: 'translate(3.4px,3.9px) rotate(8deg)', easing: 'ease-in-out' },
    { offset: .65, transform: 'translateX(3.4px) rotate(360deg)', easing: 'ease-in-out' },
    { offset: .82, transform: 'translateX(3.9px) rotate(360deg)', easing: 'ease-in-out' },
    { offset: 1,   transform: 'translateX(0) rotate(360deg)' }
  ]),
  // size: small -> big -> final
  ...run('.bg', [
    { offset: 0,   transform: 'scale(1)', easing: 'ease-in-out' },
    { offset: .3,  transform: 'scale(.5)' },
    { offset: .6,  transform: 'scale(.5)', easing: 'ease-in-out' },
    { offset: .82, transform: 'scale(1.15)', easing: 'ease-in-out' },
    { offset: 1,   transform: 'scale(1)' }
  ]),
  ...run('.clip span', t('translateY(0)', 'translateY(-100%)'), { duration: 400, easing: 'ease-out' }),
  ...run('.out', t('translate(0,0)', 'translate(16px,-16px)')),
  ...run('.in',  t('translate(-16px,16px)', 'translate(0,0)'))
];

const play = () => {
  const rate = btn.matches(':hover, :focus-visible') ? 1 : -1;
  animations.forEach(a => {
    const time = a.currentTime || 0;
    const end = a.effect.getComputedTiming().endTime;
    a.pause();
    a.playbackRate = rate;
    // play() at the finishing edge would restart the animation, so stay put
    if (rate > 0 ? time < end : time > 0) a.play();
  });
};

['mouseenter', 'mouseleave', 'focus', 'blur'].forEach(e => btn.addEventListener(e, play));
