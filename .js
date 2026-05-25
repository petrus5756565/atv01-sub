// comportamento interativo: clique/tecla para selecionar um quadrado
(function(){
    const boxes = document.querySelectorAll('.icon-box');
    const selectedName = document.getElementById('selectedName');
    if(!boxes.length || !selectedName) return;

    function setActive(box){
        boxes.forEach(b => b.classList.toggle('active', b === box));
        const name = box.getAttribute('aria-label') || 'Selecionado';
        selectedName.textContent = name;
    }

    boxes.forEach(box => {
        box.tabIndex = 0; // tornar focável
        box.addEventListener('click', () => setActive(box));
        box.addEventListener('keydown', e => {
            if(e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActive(box);
            }
        });
    });
})();