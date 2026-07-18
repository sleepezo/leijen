const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/projects', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'projects.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

app.get('/api/projects', (req, res) => {
  const projects = [
    {
      id: 1,
      title: 'gsheetautomessagewa',
      description: 'Python automation that sends WhatsApp messages from Google Sheets using pywhatkit.',
      link: 'https://github.com/sleepezo/gsheetautomessagewa'
    },
    {
      id: 2,
      title: 'todo-app',
      description: 'PHP to-do application for tracking tasks and workflows.',
      link: 'https://github.com/sleepezo/todo-app'
    },
    {
      id: 3,
      title: 'DCBOT',
      description: 'DATAMIND chatbot built to automate intelligent conversations.',
      link: 'https://github.com/sleepezo/DCBOT'
    },
    {
      id: 4,
      title: 'pythongui-automate-task-test',
      description: 'Python GUI automation tool for updating Google Sheets and Docs.',
      link: 'https://github.com/sleepezo/pythongui-automate-task-test'
    }
  ];

  res.json(projects);
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

app.listen(PORT, () => {
  console.log(`Portfolio server running on http://localhost:${PORT}`);
});