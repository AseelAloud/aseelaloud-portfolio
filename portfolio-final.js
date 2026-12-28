(() => {
 const root = document.documentElement;
 const els = [...document.querySelectorAll('.pf-section [data-pf-ar]')];
 els.forEach(el => el.dataset.pfEn = el.textContent.trim());
 const translate = () => {
  const ar = root.dir === 'rtl';
  els.forEach(el => el.textContent = ar ? el.dataset.pfAr : el.dataset.pfEn);
 };
 translate();
 new MutationObserver(translate).observe(root,{attributes:true,attributeFilter:['dir','lang']});
 if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(e => {if(e.isIntersecting){e.target.classList.add('pf-visible');observer.unobserve(e.target);}}),{threshold:.08});
  document.querySelectorAll('.pf-section .pf-card,.pf-section .pf-heading,.pf-contact').forEach(el=>{el.classList.add('pf-reveal');observer.observe(el);});
 }
 if(window.lucide) window.lucide.createIcons();
})();
