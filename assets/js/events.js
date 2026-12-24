// Keep the first photograph in the HTML so it loads with the page.
const photo = document.querySelector('.event-print img');
const caption = document.querySelector('.event-print figcaption span');
const controls = document.querySelector('.photo-controls');
const photos = [
    { src: photo.src, alt: photo.alt, title: caption.textContent },
    {
        src: '../../assets/images/home/career-connections/lockheed.png',
        alt: 'Students talking with company representatives after a presentation',
        title: 'Lockheed Martin info session'
    },
    {
        src: '../../assets/images/home/community/potluck.png',
        alt: 'Students sharing a meal in a classroom on IEEE Day',
        title: 'IEEE Day potluck'
    },
    {
        src: '../../assets/images/events/ieee/f26/2026-10-30-pumpkin-carving/pumpkin_carving.jpg',
        alt: 'Carved pumpkins lit by circuits students soldered',
        title: 'Pumpkin carving workshop'
    }
];

let currentPhoto = 0;
controls.hidden = false;
controls.addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button) return;
    currentPhoto = (currentPhoto + Number(button.dataset.step) + photos.length) % photos.length;
    const next = photos[currentPhoto];
    photo.src = next.src;
    photo.alt = next.alt;
    caption.textContent = next.title;
});

const schedule = document.querySelector('.schedule');
const template = document.querySelector('#event-template');
const timeZone = 'America/New_York';
const formatDate = (date, options) => date.toLocaleDateString('en-US', { timeZone, ...options });
const formatTime = date => date.toLocaleTimeString('en-US', { timeZone, hour: 'numeric', minute: '2-digit' });

// iCalendar lines have a 75-byte limit, including the continuation space.
function foldLine(line) {
    const encoder = new TextEncoder();
    let length = 0;
    let result = '';
    for (const character of line) {
        const bytes = encoder.encode(character).length;
        if (length + bytes > 75) {
            result += '\r\n ';
            length = 1;
        }
        result += character;
        length += bytes;
    }
    return result;
}

function calendarFile(event, start, end) {
    // UTC timestamps keep the Philadelphia start time intact on other devices.
    const stamp = date => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const escape = text => String(text ?? '').replace(/[\\,;]/g, '\\$&').replace(/\r\n?|\n/g, '\\n');
    const lines = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Temple IEEE//Events//EN',
        'BEGIN:VEVENT',
        'UID:' + escape(event.id || stamp(start)) + '@ieeetemple.github.io',
        'DTSTAMP:' + stamp(new Date()),
        'DTSTART:' + stamp(start),
        'DTEND:' + stamp(end),
        'SUMMARY:' + escape(event.title),
        'LOCATION:' + escape(event.location),
        'DESCRIPTION:' + escape([event.summary, event.description].filter(Boolean).join('\n')),
        'END:VEVENT', 'END:VCALENDAR', ''
    ];
    return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(lines.map(foldLine).join('\r\n'));
}

function eventCard(event, start, end) {
    const card = template.content.firstElementChild.cloneNode(true);
    const field = selector => card.querySelector(selector);
    const date = field('time');
    date.dateTime = start.toISOString();
    date.textContent = formatDate(start, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    field('h3').textContent = event.title;
    field('.event-description').textContent = [event.summary, event.description].filter(Boolean).join(' ');
    field('.event-hours').textContent = event.time || (end > start ? formatTime(start) + '–' + formatTime(end) : formatTime(start));
    const location = field('.event-location');
    if (event.location) location.textContent = event.location;
    else location.closest('li').remove();
    field('.event-note').textContent = event.closing || '';

    const poster = field('.event-flyer');
    if (event.image) {
        const image = poster.querySelector('img');
        image.alt = event.alt || event.title + ' flyer';
        image.addEventListener('error', () => poster.remove(), { once: true });
        image.src = event.image;
        poster.href = image.src;
    } else {
        poster.remove();
    }

    const save = field('.calendar-save');
    if (end > start) {
        save.download = (event.id || 'temple-ieee-event') + '.ics';
        save.href = calendarFile(event, start, end);
    } else {
        save.remove();
    }
    return card;
}

async function loadSchedule() {
    try {
        const response = await fetch('/assets/data/upcomingevent.json');
        if (!response.ok) throw new Error('Could not load events');
        const { upcoming } = await response.json();
        const previewId = new URLSearchParams(location.search).get('preview');
        const preview = previewId && upcoming.find(event => event.id === previewId);
        if (preview) {
            document.querySelector('.exit-preview').hidden = false;
            document.querySelector('#upcoming-title').textContent = 'Upcoming events · Preview';
        }
        const now = Date.now();
        const cards = (preview ? [preview] : upcoming)
            .map(event => ({ event, start: new Date(event.startAt), end: new Date(event.endAt ?? event.startAt) }))
            .filter(({ start, end }) => Number.isFinite(start.getTime()) && (preview || end > now))
            .sort((a, b) => a.start - b.start)
            .map(({ event, start, end }) => eventCard(event, start, end));
        if (cards.length) schedule.replaceChildren(...cards);
    } catch {
        schedule.querySelector('h3').textContent = 'The schedule is temporarily unavailable';
    } finally {
        schedule.setAttribute('aria-busy', 'false');
    }
}

loadSchedule();
