const container = document.getElementById('container');

function addFigure(type) {
    const figure = document.createElement('div');
    figure.classList.add('figure', type);

    const size = Math.random() * 80 + 20;
    const x = Math.random() * (window.innerWidth - size);
    const y = Math.random() * (window.innerHeight - size - 60);

    figure.style.left = `${x}px`;
    figure.style.top = `${y}px`;

    if (type === 'triangle') {
        figure.style.borderLeftWidth = `${size / 2}px`;
        figure.style.borderRightWidth = `${size / 2}px`;
        figure.style.borderBottomWidth = `${size}px`;
    } else {
        figure.style.width = `${size}px`;
        figure.style.height = `${size}px`;
    }

    figure.addEventListener('click', () => {
        if (figure.classList.contains('selected')) {
            figure.remove();
        } else {
            document.querySelectorAll('.figure').forEach(f => f.classList.remove('selected'));
            figure.classList.add('selected');
        }
    });

    container.appendChild(figure);
}

function addMultipleFigures() {
    const count = parseInt(document.getElementById('figureCount').value) || 1;
    const types = ['square', 'triangle', 'circle'];
    for (let i = 0; i < count; i++) {
        addFigure(types[Math.floor(Math.random() * types.length)]);
    }
}

function selectFigure(fig) {
    document.querySelectorAll('.figure').forEach(f => f.classList.remove('selected'));
    fig.classList.add('selected');
}
