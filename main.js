let menu = document.querySelector('#menu-bars');
let navbar = document.querySelector('.navbar');

menu.onclick = () =>{
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
    
}


window.onscroll = () =>{
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');
    
}

document.querySelector('#search-icon').onclick = () =>{
    document.querySelector('#search-form').classList.toggle('active');

} 

document.querySelector('#close').onclick = () =>{
    document.querySelector('#search-form').classList.remove('active');

} 

const sr = ScrollReveal({
  origin: 'top',
  distance: '85px', 
  duration: 2500,
  reset: true
})
sr.reveal ('.popular-content', {delay:400});
sr.reveal ('.main', {delay:400});
sr.reveal ('.speices-box', {delay:400});
sr.reveal ('.team-content', {delay:400});
sr.reveal ('.contact', {delay:400});



