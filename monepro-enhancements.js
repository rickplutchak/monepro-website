(() => {
 const run=()=>{
 const nav=document.querySelector('.site-header .nav');
 const hero=document.querySelector('.hero-actions');
 const portal='https://rickplutchak.zipforhome.com/';
 const limits='https://rickplutchak.github.io/California-Conforming-Loan-limits/';
 const reviews='https://rickplutchak.github.io/Reviews/';
 const add=(parent,label,url,cls='')=>{const a=document.createElement('a');a.textContent=label;a.href=url;a.className=cls;parent.append(a);return a;};
 if(nav){nav.replaceChildren();for(const [label,url] of [['Mortgage Calculator','https://rickplutchak.github.io/mortgage-calculator/'],['Loan Solutions','#solutions'],['FAQ','#faqs'],['2027 Conforming Limits',limits],['Client Reviews',reviews],['Apply / Client Login',portal]])add(nav,label,url,url===portal?'nav-cta mp-nav-pill':'mp-nav-pill');}
 if(hero){const apply=hero.querySelector('a[href*="zipforhome.com"]');if(apply)apply.classList.add('button','secure-apply');hero.querySelectorAll('a').forEach(a=>{if(a.href.toLowerCase().includes('california-conforming-loan-limits')||a.classList.contains('loan-limits-link'))a.remove();});}
 const logo=document.querySelector('.site-header > .brand');if(logo)logo.href='https://monepro.com/';
 const solutions=document.querySelector('#solutions');
 if(solutions&&!document.querySelector('#client-reviews')){
 const section=document.createElement('section');section.id='client-reviews';section.className='mp-reviews';section.setAttribute('aria-labelledby','mp-reviews-heading');
 section.innerHTML='<div class="mp-reviews-stars" aria-hidden="true">&#9733; &#9733; &#9733; &#9733; &#9733;</div><h2 id="mp-reviews-heading">Client Reviews</h2><p>Discover what clients have to say about their mortgage experience.</p>';
 add(section,'Read Client Reviews',reviews,'button mp-reviews-link');
 (solutions.closest('section')||solutions).before(section);
 }
 };if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
})();
