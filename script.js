let data = JSON.parse(localStorage.getItem('tasks') || '[]');
let edit = -1;

const list = document.getElementById('list');
const msg = document.getElementById('msg');
const form = document.getElementById('f');
const submitBtn = document.getElementById('submit-btn');

function showMessage(text, isError = false) {
    msg.textContent = text;
    msg.className = isError ? 'msg-error' : 'msg-success';
    msg.classList.remove('hidden');
    setTimeout(() => msg.classList.add('hidden'), 3000);
}

function save() {
    localStorage.setItem('tasks', JSON.stringify(data));
}

function draw() {
    list.innerHTML = '';
    data.forEach((t, i) => {
        let d = document.createElement('div');
        d.className = `card prio-${t.prio}`;
        d.innerHTML = `
            <div class="card-content">
                <div class="card-title">${t.title}</div>
                <div class="card-desc">${t.desc}</div>
                <div class="card-meta">
                    <span>📅 ${t.date}</span>
                    <span>⚠️ Priorytet: ${t.prio}</span>
                    <span>📌 ${t.status}</span>
                </div>
            </div>
            <div class="card-actions">
                <button class="btn-edit" onclick="ed(${i})">Edytuj</button>
                <button class="btn-del" onclick="del(${i})">Usuń</button>
            </div>
        `;
        list.appendChild(d);
    });
}

form.onsubmit = e => {
    e.preventDefault();
    
    const titleVal = document.getElementById('title').value.trim();
    const descVal = document.getElementById('desc').value.trim();
    const dateVal = document.getElementById('date').value;
    const prioVal = document.getElementById('prio').value;
    const statusVal = document.getElementById('status').value;

    if (!titleVal || !descVal || !dateVal) {
        showMessage('Uzupełnij wszystkie wymagane pola!', true);
        return;
    }

    let t = { title: titleVal, desc: descVal, date: dateVal, prio: prioVal, status: statusVal };

    if (edit < 0) {
        data.push(t);
        showMessage('Zadanie zostało dodane pomyślnie!');
    } else {
        data[edit] = t;
        edit = -1;
        submitBtn.textContent = 'Dodaj zadanie';
        showMessage('Zadanie zostało zaktualizowane!');
    }

    save();
    draw();
    form.reset();
};

window.del = i => {
    if(confirm('Czy na pewno chcesz usunąć to zadanie?')) {
        data.splice(i, 1);
        save();
        draw();
        showMessage('Zadanie zostało usunięte.');
    }
}

window.ed = i => {
    let t = data[i];
    document.getElementById('title').value = t.title;
    document.getElementById('desc').value = t.desc;
    document.getElementById('date').value = t.date;
    document.getElementById('prio').value = t.prio;
    document.getElementById('status').value = t.status;
    
    edit = i;
    submitBtn.textContent = 'Zapisz zmiany';
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Przewija do góry, żeby było widać formularz
}

draw();