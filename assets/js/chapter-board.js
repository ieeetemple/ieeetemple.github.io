// Semesters are ordered newest first. The initially visible roster is current.
(() => {
    const directory = document.querySelector('.board-directory');
    const rosters = [...directory.querySelectorAll('[data-board-term]')];
    const current = rosters.findIndex(roster => !roster.hidden);
    if (current < 0 || rosters.length < 2) return;

    const picker = document.createElement('details');
    picker.className = 'board-picker';
    picker.innerHTML = `
        <summary><span class="board-term"></span><span class="board-status"></span></summary>
        <div class="board-options" role="group" aria-label="Choose a semester"></div>`;
    const summary = picker.querySelector('summary');
    const options = picker.querySelector('.board-options');
    const term = picker.querySelector('.board-term');
    const status = picker.querySelector('.board-status');

    const buttons = rosters.map((roster, index) => {
        const semester = roster.dataset.boardTerm;
        roster.setAttribute('aria-label', semester + ' executive board');
        const button = document.createElement('button');
        button.type = 'button';
        const label = document.createElement('span');
        label.textContent = index === current ? 'Current' : index < current ? 'Upcoming' : 'Past E-Board';
        button.append(semester, label);
        options.append(button);
        button.addEventListener('click', () => {
            select(index);
            close();
        });
        return button;
    });

    function select(index) {
        rosters.forEach((roster, i) => {
            roster.hidden = i !== index;
            buttons[i].setAttribute('aria-pressed', String(i === index));
        });
        term.textContent = rosters[index].dataset.boardTerm;
        status.textContent = buttons[index].lastElementChild.textContent;
    }

    function close() {
        picker.open = false;
        summary.focus({ preventScroll: true });
    }

    select(current);
    directory.querySelector('.section-header').append(picker);
    picker.addEventListener('keydown', event => {
        if (event.key === 'Escape' && picker.open) close();
    });
    picker.addEventListener('focusout', event => {
        if (event.relatedTarget && !picker.contains(event.relatedTarget)) picker.open = false;
    });
    document.addEventListener('click', event => {
        if (picker.open && !picker.contains(event.target)) picker.open = false;
    });
})();
