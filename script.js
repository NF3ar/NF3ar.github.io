// =========================================================
// Projects
// To add a project, copy the example below into the list
// (remove the // in front of each line) and fill it in.
// While the list is empty, the page shows "Coming soon".
// =========================================================

const projects = [
    // {
    //     title: 'Project name',
    //     description: 'What it is, what you built, the result.',
    //     tech: ['Python', 'pandas'],
    //     link: 'https://github.com/NF3ar/project-repo',
    // },
];

function createProjectCard(project) {
    const card = document.createElement('article');
    card.className = 'card';

    const title = document.createElement('h3');
    title.textContent = project.title;
    card.append(title);

    if (project.description) {
        const description = document.createElement('p');
        description.textContent = project.description;
        card.append(description);
    }

    if (project.tech && project.tech.length) {
        const tags = document.createElement('ul');
        tags.className = 'tags tags--small';
        for (const name of project.tech) {
            const tag = document.createElement('li');
            tag.textContent = name;
            tags.append(tag);
        }
        card.append(tags);
    }

    if (project.link) {
        const link = document.createElement('a');
        link.className = 'card__link';
        link.href = project.link;
        link.textContent = 'View project →';
        card.append(link);
    }

    return card;
}

function renderProjects() {
    const list = document.getElementById('project-list');
    const emptyMessage = document.getElementById('projects-empty');
    if (!list || projects.length === 0) return;

    list.append(...projects.map(createProjectCard));
    emptyMessage.hidden = true;
}

renderProjects();
