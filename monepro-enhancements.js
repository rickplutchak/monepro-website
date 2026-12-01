(() => {
 const nav=document.querySelector('.site-header .nav');
 const hero=document.querySelector('.hero-actions');
 const portal='https://rickplutchak.zipforhome.com/';
 const limits='https://rickplutchak.github.io/California-Conforming-Loan-limits/';
 const add=(parent,label,url,cls='')=>{const a=document.createElement('a');a.textContent=label;a.href=url;a.className=cls;parent.append(a);return a;};
 if(nav){
 const home=add(nav,'Home','https://monepro.com/');nav.prepend(home);
 if(!nav.querySelector('a[href*="mortgage-calculator"]'))add(nav,'Mortgage Calculator','https://rickplutchak.github.io/mortgage-calculator/');
 add(nav,'2027 Loan Limits',limits);add(nav,'Reviews','https://rickplutchak.github.io/Reviews/');
 const apply=nav.querySelector('a[href*="zipforhome.com"]');if(apply){apply.textContent='Apply Now';}else{add(nav,'Apply Now',portal);}
 add(nav,'Sign In',portal);
 const cta=nav.querySelector('.nav-cta');if(cta)nav.append(cta);
 }
 if(hero){const apply=hero.querySelector('a[href*="zipforhome.com"]');if(apply){apply.classList.add('button','secure-apply');}add(hero,'2027 Conforming Loan Limits ↗',limits,'button loan-limits-link');}
 const logo=document.querySelector('.site-header > .brand');if(logo)logo.href='https://monepro.com/';
})();
