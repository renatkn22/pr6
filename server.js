
const express = require('express');
const Joi = require('joi');
const path = require('path');

const app = express();
const PORT = 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

let tasks = [
    { id: 1, title: 'Изучить Node.js' },
    { id: 2, title: 'Сделать практическую работу' }
];

const taskSchema = Joi.object({
    title: Joi.string().min(3).max(100).required()
});

// Главная страница
app.get('/', (req, res) => {
    res.render('tasks', { tasks });
});

// Получение всех задач
app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});

// Создание задачи
app.post('/api/tasks', (req, res) => {
    const { error, value } = taskSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            message: error.details[0].message
        });
    }

    const task = {
        id: Date.now(),
        title: value.title
    };

    tasks.push(task);

    res.status(201).json({
        message: 'Задача успешно создана!',
        task
    });
});

// Обновление задачи
app.put('/api/tasks/:id', (req, res) => {
    const { error, value } = taskSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            message: error.details[0].message
        });
    }

    const task = tasks.find(t => t.id === Number(req.params.id));

    if (!task) {
        return res.status(404).json({
            message: 'Задача не найдена'
        });
    }

    task.title = value.title;

    res.json({
        message: 'Задача успешно обновлена!',
        task
    });
});

// Удаление задачи
app.delete('/api/tasks/:id', (req, res) => {
    const index = tasks.findIndex(
        t => t.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: 'Задача не найдена'
        });
    }

    tasks.splice(index, 1);

    res.json({
        message: 'Задача успешно удалена!'
    });
});

app.listen(PORT, () => {
    console.log(`Server started: http://localhost:${PORT}`);
});
