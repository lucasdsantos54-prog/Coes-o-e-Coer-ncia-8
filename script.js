function openTab(tabName) {
    // Ocultar todos os conteúdos de abas
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));

    // Remover classe 'active' de todos os botões
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(button => button.classList.remove('active'));

    // Mostrar o conteúdo da aba clicada
    document.getElementById(tabName).classList.add('active');

    // Adicionar classe 'active' ao botão clicado
    event.target.classList.add('active');
}

function highlightExample(tabId) {
    const tab = document.getElementById(tabId);
    const examples = tab.querySelectorAll('.example');
    examples.forEach(example => {
        example.style.backgroundColor = example.style.backgroundColor === 'yellow' ? '#e7f3e7' : 'yellow';
    });
}

function animateSection(tabId) {
    const tab = document.getElementById(tabId);
    tab.style.transform = 'scale(1.05)';
    setTimeout(() => {
        tab.style.transform = 'scale(1)';
    }, 300);
}

function toggleVisibility(tabId) {
    const tab = document.getElementById(tabId);
    const table = tab.querySelector('table');
    if (table) {
        table.style.display = table.style.display === 'none' ? 'table' : 'none';
    }
}