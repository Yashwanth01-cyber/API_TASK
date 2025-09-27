const API_URL = 'http://localhost:3000/api/items';
const itemList = document.getElementById('item-list');
const addBtn = document.getElementById('addBtn');

// Fetch and display items
async function fetchItems() {
  const res = await fetch(API_URL);
  const data = await res.json();
  itemList.innerHTML = '';

  data.forEach(item => {
    const li = document.createElement('li');
    
    const text = document.createElement('span');
    text.textContent = `${item.name} - ${item.description}`;
    
    const actions = document.createElement('div');
    
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'edit-btn';
    editBtn.onclick = () => editItem(item);

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.className = 'delete-btn';
    delBtn.onclick = () => deleteItem(item.id);

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);
    
    li.appendChild(text);
    li.appendChild(actions);
    itemList.appendChild(li);
  });
}

// Add new item
addBtn.addEventListener('click', async () => {
  const name = document.getElementById('name').value.trim();
  const description = document.getElementById('description').value.trim();
  if (!name || !description) return alert('Please fill both fields!');

  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, description })
  });

  document.getElementById('name').value = '';
  document.getElementById('description').value = '';
  fetchItems();
});

// Delete item
async function deleteItem(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  fetchItems();
}

// Edit item
function editItem(item) {
  const newName = prompt('Edit Name:', item.name);
  const newDesc = prompt('Edit Description:', item.description);
  if (!newName || !newDesc) return;

  fetch(`${API_URL}/${item.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: newName, description: newDesc })
  }).then(fetchItems);
}

// Initial load
fetchItems();
