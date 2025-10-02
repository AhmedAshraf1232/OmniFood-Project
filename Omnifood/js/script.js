// setCurrent Year
let year = document.querySelector(".year") ;
year.innerHTML = new Date().getFullYear() ;
// Mobile Navigation bar  ('nav-open')
const btnnav = document.querySelector(".btn-mobile-nav") ;
let navHeader = document.querySelector('.header');
btnnav.addEventListener('click',()=>{
    navHeader.classList.toggle("nav-open") ;
})
// sticky navigation
let sectionHero = document.querySelector('.section-hero')
const obs= new IntersectionObserver((entries)=>{
    const ent = entries[0] ;
    if(ent.isIntersecting === false){
        console.log(ent);
        document.body.classList.add("sticky");

    }
    if(ent.isIntersecting){
        console.log(ent);
        document.body.classList.remove("sticky");

    }
},
{
    root:null,
    threshold:0,
    rootMargin:"-80px" 
});
obs.observe(sectionHero)

// links and scroll
const allLinks = document.querySelectorAll('a:link');
allLinks.forEach((links)=>{
    links.addEventListener('click',(e)=>{ 
        e.preventDefault();
        const id = links.getAttribute('href');
        if(id === "#"){
            window.scrollTo({
                top:0 ,
                behavior: 'smooth',
            })
        }
        if(id !=="#" && id.startsWith("#")){ 
            const section = document.querySelector(id) ;
            section.scrollIntoView({behavior: 'smooth'});
        }
        if(links.classList.contains("main-nav-link")){
            navHeader.classList.remove("nav-open");
        }
    })
})
// 