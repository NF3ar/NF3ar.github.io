// =========================================================
// Skills (shown as `git status` in the Skills section)
// Move a skill between lists as it grows:
//   untracked -> staged -> committed
// =========================================================

const skills = {
    // Solid foundation
    committed: [
        'HR Strategy',
        'Talent Acquisition',
        'Change Management',
        'HR Analytics',
        'Learning & Development',
        'Leadership',
        'Public Speaking',
        'Microsoft Office',
        'English (Full Professional)',
    ],
    // Working on it daily
    staged: [
        'Python',
        'Data Science',
        'AI',
    ],
    // Exploring
    untracked: [
        '3D Design',
        'Electronics',
    ],
};

// Heading and note shown for each list, in display order
const skillGroups = [
    { key: 'committed', title: 'Committed', note: '(solid foundation)' },
    { key: 'staged', title: 'Changes staged', note: '(working on it daily)' },
    { key: 'untracked', title: 'Untracked', note: '(exploring)' },
];

function createSkillGroup(group, items) {
    const wrapper = document.createElement('div');
    wrapper.className = `term-group term-group--${group.key}`;

    const heading = document.createElement('h3');
    heading.textContent = `${group.title} `;
    const note = document.createElement('span');
    note.className = 'term-note';
    note.textContent = group.note;
    heading.append(note);
    wrapper.append(heading);

    const tags = document.createElement('ul');
    tags.className = 'tags';
    for (const name of items) {
        const tag = document.createElement('li');
        tag.textContent = name;
        tags.append(tag);
    }
    wrapper.append(tags);

    return wrapper;
}

function renderSkills() {
    const list = document.getElementById('skill-list');
    if (!list) return;

    for (const group of skillGroups) {
        const items = skills[group.key] || [];
        if (items.length) list.append(createSkillGroup(group, items));
    }
}

renderSkills();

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
    {
        title: 'big-brother',
        description: 'A VsCode extension that lets you define and monitor your software architecture, and delegate to your agents',
        tech: ['Typescript', 'VsCode Extension API'],
        link: 'https://github.com/NF3ar/big_brother',
    }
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
