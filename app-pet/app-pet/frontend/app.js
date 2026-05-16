const API_URL = 'http://localhost:3000/api/entries';

const form = document.getElementById('entry-form');
const entryId = document.getElementById('entry-id');
const title = document.getElementById('title');
const description = document.getElementById('description');
const happenedAt = document.getElementById('happenedAt');
const entriesList = document.getElementById('entries-list');
const message = document.getElementById('message');
const cancelEdit = document.getElementById('cancel-edit');
const formTitle = document.getElementById('form-title');
const reloadBtn = document.getElementById('reload-btn');

function showMessage(text) {
  message.textContent = text;
}

function clearForm() {
  form.reset();
  entryId.value = '';
  formTitle.textContent = 'Novo registro';
  cancelEdit.classList.add('hidden');
  happenedAt.value = new Date().toISOString().slice(0, 16);
}

function formatDate(date) {
  return new Date(date).toLocaleString('pt-BR');
}

async function loadEntries() {
  const response = await fetch(API_URL);
  const entries = await response.json();

  if (!entries.length) {
    entriesList.innerHTML = '<p>Nenhum registro encontrado.</p>';
    return;
  }

  entriesList.innerHTML = entries.map(entry => `
    <div class="entry-item">
      <h3>${entry.title}</h3>
      <p>${formatDate(entry.happenedAt)}</p>
      <p>${entry.description}</p>
      <div class="entry-buttons">
        <button onclick="editEntry('${entry._id}')">Editar</button>
        <button onclick="deleteEntry('${entry._id}')">Excluir</button>
      </div>
    </div>
  `).join('');
}

async function saveEntry(data) {
  const id = entryId.value;
  const url = id ? `${API_URL}/${id}` : API_URL;
  const method = id ? 'PUT' : 'POST';

  await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
}

window.editEntry = async function (id) {
  const response = await fetch(`${API_URL}/${id}`);
  const entry = await response.json();

  entryId.value = entry._id;
  title.value = entry.title;
  description.value = entry.description;
  happenedAt.value = new Date(entry.happenedAt).toISOString().slice(0, 16);

  formTitle.textContent = 'Editar registro';
  cancelEdit.classList.remove('hidden');
  showMessage('Editando registro.');
};

window.deleteEntry = async function (id) {
  if (!confirm('Deseja excluir este registro?')) return;

  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  showMessage('Registro excluído.');
  loadEntries();
};

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    title: title.value,
    description: description.value,
    happenedAt: happenedAt.value
  };

  await saveEntry(data);
  showMessage(entryId.value ? 'Registro atualizado.' : 'Registro criado.');
  clearForm();
  loadEntries();
});

cancelEdit.addEventListener('click', () => {
  clearForm();
  showMessage('Edição cancelada.');
});

reloadBtn.addEventListener('click', loadEntries);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('./service-worker.js');
      console.log('Service Worker registrado com sucesso.');
    } catch (error) {
      console.log('Erro ao registrar Service Worker:', error);
    }
  });
}

clearForm();
loadEntries();

const PETS_API_URL = 'http://localhost:3000/api/pets'; // Ajuste para sua URL de deploy depois

// Elementos do novo formulário de pets
const petForm = document.getElementById('pet-form');
const petName = document.getElementById('pet-name');
const petSpecies = document.getElementById('pet-species');
const petSelect = document.getElementById('pet-select');

// Função para carregar os pets no formulário de registros
async function loadPetsForSelect() {
  const response = await fetch(PETS_API_URL);
  const pets = await response.json();
  
  if (pets.length === 0) {
    petSelect.innerHTML = '<option value="">Nenhum pet cadastrado</option>';
    return;
  }

  petSelect.innerHTML = pets.map(pet => 
    `<option value="${pet._id}">${pet.name} (${pet.species})</option>`
  ).join('');
}

// Lógica para salvar um novo pet
petForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = { name: petName.value, species: petSpecies.value };

  await fetch(PETS_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  petForm.reset();
  loadPetsForSelect(); // Atualiza a lista no select
  showMessage('Pet cadastrado com sucesso!');
});

// Inicialização
loadPetsForSelect();

entriesList.innerHTML = entries.map(entry => `
  <div class="entry-item p-3 rounded shadow-sm border mb-3">
    <div class="d-flex justify-content-between align-items-start">
      <h3 class="h6 fw-bold mb-1">${entry.title}</h3>
      <span class="badge bg-light text-dark border">${formatDate(entry.happenedAt)}</span>
    </div>
    <p class="small text-muted mb-2">${entry.description}</p>
    <div class="entry-buttons d-flex gap-2">
      <button class="btn btn-outline-info btn-sm" onclick="editEntry('${entry._id}')">Editar</button>
      <button class="btn btn-outline-danger btn-sm" onclick="deleteEntry('${entry._id}')">Excluir</button>
    </div>
  </div>
`).join('');