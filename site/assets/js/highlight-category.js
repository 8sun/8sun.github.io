const path = location.pathname.replace(/\/(?:index\.html)?$/, '/index.html');
const category = path.replace(/\/(\d+)\/index\.html$/, '.html');
for (const link of document.querySelectorAll('.masthead nav a, .info a')) {
    if (link.pathname === category) link.setAttribute('aria-current', 'page');
    else if (document.querySelector('.category-link')?.pathname === link.pathname) {
        link.setAttribute('aria-current', 'location');
    }
}

for (const time of document.querySelectorAll('time[datetime]')) {
    time.textContent = time.dateTime.split('-').reverse().join('.');
}

// Older Markdown files sometimes begin with the same title as the template.
const heading = document.querySelector('article .prose > :is(h1,h2):first-child');
if (heading && heading.textContent.trim() === document.querySelector('article h1').textContent.trim()) {
    heading.remove();
}
