async function loadProjects() {
  try {
    const response = await fetch('/api/projects');
    const projects = await response.json();
    const container = document.getElementById('projectsContainer');

    container.innerHTML = '';
    projects.forEach(project => {
      const card = document.createElement('div');
      card.className = 'project-card';
      card.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a href="${project.link}" target="_blank">View Project</a>
      `;
      container.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading projects:', error);
    document.getElementById('projectsContainer').innerHTML = '<p>Unable to load projects at this time.</p>';
  }
}

window.addEventListener('DOMContentLoaded', loadProjects);
