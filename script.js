// Views
const listView = document.getElementById('list-view');
const editorView = document.getElementById('editor-view');
const detailView = document.getElementById('detail-view');

//List View 
const newEntryBtn = document.getElementById('new-entry-btn');
const entryList = document.getElementById('entry-list');
const emptyMessage = document.getElementById('empty-message');

//Editor view
const backBtn = document.getElementById('back-btn');
const saveBtn = document.getElementById('save-btn');
const entryTitle = document.getElementById('entry-title');
const entryBody = document.getElementById('entry-body');

//Detail view
const detailBackBtn = document.getElementById('detail-back-btn');
const editBtn = document.getElementById('edit-btn');
const deleteBtn = document.getElementById('delete-btn');
const detailTitle = document.getElementById('detail-title');
const detailDate = document.getElementById('detail-date');
const detailBody = document.getElementById('detail-body');

// Load entries from localStorage or start with empty array
let entries = JSON.parse(localStorage.getItem('journal-entries') || '[]');

//Keep track of which entry is currently open
let currentId = null;


// Saven entries to localStorage
function saveEntries() {
    localStorage.setItem('journal-entries', JSON.stringify(entries));
}

// Generate a unique ID for each entry
function generateId() {
    return Date.now().toString();
}

// Format a date nicely 
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-AU' , {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric' 
    });
}

// Show one view, hide the others
function showView(view) {
    listView.classList.add('hidden');
    editorView.classList.add('hidden');
    detailView.classList.add('hidden');
    view.classList.remove('hidden');
}

function renderList() {
    entryList.innerHTML = '';

    if (entries.length === 0) {
        emptyMessage.classList.remove('hidden');
        return;
    }
    emptyMessage.classList.add('hidden');

    entries.forEach(function(entry) {
        const li = document.createElement('li');
    
        li.innerHTML = `
            <div class="entry-title">${entry.title || 'Untitled'}</div>
            <div class="entry-preview">${entry.body || ''}</div>
            <div class="entry-date">${formatDate(entry.date)}</div>
        `;

        li.addEventListener('click', function() {
            openDetail(entry.id);
        });

        entryList.appendChild(li);
    });
            }

   function openNewEditor() {
    currentId = null;
    entryTitle.value = '';
    entryBody.value = '';
    showView(editorView);
    entryTitle.focus();
}

function openDetail(id) {
    currentId = id;
    const entry = entries.find(function(e) {
        return e.id === id;
    });

    detailTitle.textContent = entry.title || 'Untitled';
    detailDate.textContent = formatDate(entry.date);
    detailBody.textContent = entry.body;

    showView(detailView);
}

function openEditEditor() {
    const entry = entries.find(function(e) {
        return e.id === currentId;
    });

    entryTitle.value = entry.title;
    entryBody.value = entry.body;
    showView(editorView); 
}

function saveEntry() {
    const title = entryTitle.value.trim();
    const body = entryBody.value.trim();

    if (title === '' && body === '') return;

    if (currentId === null) {
            // Create a new entry
        const newEntry = {
            id: generateId(),
            title: title,
            body: body,
            date: new Date().toISOString()
        };
        entries.push(newEntry);
    } else {
        // Update existing entry
        entries = entries.map(function(entry) {
            if (entry.id === currentId) {
                return {
                    id: entry.id,
                    title: title,
                    body: body,
                    date: entry.date
                };
            }
            return entry;
        });
    }

saveEntries();
renderList();
showView(listView);
}

function deleteEntry() {
    const confirmed = confirm('Are you sure you want to delete this entry?');
    if (!confirmed) return;
    
    entries = entries.filter(function(entry) {
        return entry.id !== currentId;
    });
    saveEntries();
    renderList();
    showView(listView);
}

newEntryBtn.addEventListener('click', openNewEditor);
backBtn.addEventListener('click', function() {
    showView(listView);
});
saveBtn.addEventListener('click', saveEntry);
detailBackBtn.addEventListener('click', function() {
    showView(listView);
});
editBtn.addEventListener('click', openEditEditor);
deleteBtn.addEventListener('click', deleteEntry);

renderList();
