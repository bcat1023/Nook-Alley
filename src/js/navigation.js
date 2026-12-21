let pathname = String(window.location.pathname).slice(1,-1)
if(!pathname) {
    pathname = 'home'
}
document.getElementById(pathname).classList.add('active');