// Pokémon App JavaScript

// Modal management
const loginModal = document.getElementById('login-modal');
const registerModal = document.getElementById('register-modal');
const crudModal = document.getElementById('crud-modal');

const loginBtn = document.getElementById('login-btn');
const showRegister = document.getElementById('show-register');
const showLogin = document.getElementById('show-login');
const addPokemonBtn = document.getElementById('add-pokemon-btn');
const crudCancel = document.getElementById('crud-cancel');
const crudForm = document.getElementById('crud-form');
const crudSubmit = document.getElementById('crud-submit');
const crudTitle = document.getElementById('crud-title');

let editingPokemon = null;

// Show login modal
loginBtn.addEventListener('click', () => {
    loginModal.classList.remove('hidden');
    loginModal.classList.add('flex');
});

// Show register modal
showRegister.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.add('hidden');
    loginModal.classList.remove('flex');
    registerModal.classList.remove('hidden');
    registerModal.classList.add('flex');
});

// Show login modal from register
showLogin.addEventListener('click', (e) => {
    e.preventDefault();
    registerModal.classList.add('hidden');
    registerModal.classList.remove('flex');
    loginModal.classList.remove('hidden');
    loginModal.classList.add('flex');
});

// Show CRUD modal for adding
addPokemonBtn.addEventListener('click', () => {
    editingPokemon = null;
    crudTitle.textContent = 'Add Pokémon';
    crudSubmit.textContent = 'Add';
    crudForm.reset();
    crudModal.classList.remove('hidden');
    crudModal.classList.add('flex');
});

// Cancel CRUD modal
crudCancel.addEventListener('click', () => {
    crudModal.classList.add('hidden');
    crudModal.classList.remove('flex');
});

// Handle CRUD form submission
crudForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('pokemon-name').value;
    const type = document.getElementById('pokemon-type').value;
    const level = document.getElementById('pokemon-level').value;

    if (editingPokemon) {
        // Edit existing Pokémon
        editingPokemon.querySelector('h4').textContent = name;
        editingPokemon.querySelector('.type').textContent = `Type: ${type}`;
        editingPokemon.querySelector('.level').textContent = `Level: ${level}`;
    } else {
        // Add new Pokémon
        addPokemonToTeam(name, type, level);
    }

    crudModal.classList.add('hidden');
    crudModal.classList.remove('flex');
});

// Function to add Pokémon to team
function addPokemonToTeam(name, type, level) {
    const teamList = document.getElementById('team-list');
    const pokemonCard = document.createElement('div');
    pokemonCard.className = 'bg-gray-50 p-4 rounded-lg border';
    pokemonCard.innerHTML = `
        <h4 class="font-semibold text-lg">${name}</h4>
        <p class="type text-gray-600">Type: ${type}</p>
        <p class="level text-gray-600">Level: ${level}</p>
        <div class="mt-2 space-x-2">
            <button class="edit-btn bg-pokemon-blue text-white px-3 py-1 rounded text-sm hover:bg-blue-700">Edit</button>
            <button class="delete-btn bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-700">Delete</button>
        </div>
    `;

    // Add event listeners for edit and delete
    pokemonCard.querySelector('.edit-btn').addEventListener('click', () => editPokemon(pokemonCard));
    pokemonCard.querySelector('.delete-btn').addEventListener('click', () => deletePokemon(pokemonCard));

    teamList.appendChild(pokemonCard);
}

// Function to edit Pokémon
function editPokemon(card) {
    editingPokemon = card;
    const name = card.querySelector('h4').textContent;
    const type = card.querySelector('.type').textContent.replace('Type: ', '');
    const level = card.querySelector('.level').textContent.replace('Level: ', '');

    document.getElementById('pokemon-name').value = name;
    document.getElementById('pokemon-type').value = type;
    document.getElementById('pokemon-level').value = level;

    crudTitle.textContent = 'Edit Pokémon';
    crudSubmit.textContent = 'Update';
    crudModal.classList.remove('hidden');
    crudModal.classList.add('flex');
}

// Function to delete Pokémon
function deletePokemon(card) {
    card.remove();
}

// Close modals when clicking outside
[loginModal, registerModal, crudModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }
    });
});
