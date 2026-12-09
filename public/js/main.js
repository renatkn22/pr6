
const notyf = new Notyf({
    duration: 3000,
    position: {
        x: 'right',
        y: 'top'
    }
});

const form = document.getElementById('taskForm');
const input = document.getElementById('taskTitle');
const taskList = document.getElementById('taskList');

// Создание задачи
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    try {
        const response = await fetch('/api/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: input.value
            })
        });

        const data = await response.json();

        if (response.ok) {
            notyf.success(data.message);

            const li = document.createElement('li');
            li.dataset.id = data.task.id;

            const span = document.createElement('span');
            span.textContent = data.task.title;

            const button = document.createElement('button');
            button.textContent = 'Удалить';
            button.className = 'deleteBtn';
            button.type = 'button';

            li.append(span, button);
            taskList.appendChild(li);

            input.value = '';
        } else {
            notyf.error(data.message);
        }
    } catch (error) {
        notyf.error('Ошибка соединения с сервером');
    }
});

// Удаление задачи
taskList.addEventListener('click', async (e) => {
    if (!e.target.classList.contains('deleteBtn')) return;

    const li = e.target.closest('li');
    const id = li.dataset.id;

    try {
        const response = await fetch(`/api/tasks/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (response.ok) {
            notyf.success(data.message);
            li.remove();
        } else {
            notyf.error(data.message);
        }
    } catch (error) {
        notyf.error('Ошибка соединения с сервером');
    }
});
