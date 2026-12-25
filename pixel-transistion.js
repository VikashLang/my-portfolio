const container = document.querySelector('.pixel-container');
const totalPixel =5 * 5;
container.innerHTML = Array.from({length:totalPixel},()=>{
    const delay = Math.random() * 0.8;
    return `<div class="pixel"
        style="--delay: ${delay}s">
    </div>`;
}).join('');

if (sessionStorage.getItem('pixelTransition')=== 'true') {
    
    sessionStorage.removeItem('pixelTransition');
    container.classList.add('reveal')
    const pixels = container.querySelectorAll('.pixel')
    setTimeout(() =>{
        container.classList.remove('reveal')
    },1300)
}


document.querySelectorAll('a').forEach(link =>{
    link.addEventListener('click',(e)=>{
        const destination = new URL(link.href);
        if(
            destination.origin !== location.origin ||
            link.target ==='_blank' ||
            link.hasAttribute('download') ||
            destination.href === location.href
        ){
            return;
        }
        e.preventDefault();
        container.classList.remove('reveal')
        container.classList.remove('cover')
        sessionStorage.setItem('pixelTransition','true');
        container.classList.add('cover')
        setTimeout(() =>{
            window.location.href = destination.href;}
            ,1300)
        })
    })
