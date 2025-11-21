const opcoes = document.querySelectorAll(".Op");
const videoInfo = document.getElementById("videoInfo");
const textoInfo = document.getElementById("textoInfo");

opcoes.forEach(opcao => {
    opcao.addEventListener("mouseenter", () => 
    {
        const video = opcao.getAttribute("data-video");
        const textoId = opcao.getAttribute("data-texto-id");
        const texto = document.getElementById(textoId).innerHTML;

        videoInfo.src = video;
        textoInfo.innerHTML = texto;
        reloadAnimations();
    });
});
function reloadAnimations() {
    const video = document.querySelector('.DivVideo');
    const text = document.getElementById('textoInfo');
    
    video.style.animation = 'none';
    text.style.animation = 'none';
    
    void video.offsetWidth;
    void text.offsetWidth;

  
    video.style.animation = 'slideIn 1s forwards 0.5s';
    text.style.animation = 'slideIn 1s forwards 0.8s';
}
