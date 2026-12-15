import { getFavoriteTasks, saveFavoriteTasks } from "../storageUtils.js";
import { EventBus, EVENTS } from "../events.js";

const template = document.createElement('template');
template.innerHTML = `
    <link rel="stylesheet" href="popup.css">
    <style>
        :host {
            width: auto;
            padding: 0;
        }

        .favorites-section {
            margin-top: 12px;
            border: 1px solid #dfe1e6;
            border-radius: 4px;
            overflow: hidden;
            font-size: 13px;
        }

        .favorites-header {
            padding: 8px 10px;
            background: #f4f5f7;
            border-bottom: 1px solid #dfe1e6;
            font-weight: 600;
            color: #42526e;
        }

        .favorites-list {
            max-height: 260px;
            overflow-y: auto;
        }

        .favorite-row {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 6px 10px;
            border-bottom: 1px solid #f4f5f7;
        }

        .favorite-row:last-child {
            border-bottom: none;
        }

        .favorite-row:nth-child(even) {
            background: #fafbfc;
        }

        .favorite-row:hover {
            background: #ebecf0;
        }

        .favorite-info {
            flex: 1;
            min-width: 0;
            display: flex;
            flex-direction: column;
        }

        .favorite-name {
            font-weight: 600;
            color: #172b4d;
        }

        .favorite-task {
            color: #6b778c;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .favorites-list:empty::after {
            content: 'No favorite tasks.';
            display: block;
            padding: 8px 10px;
            text-align: center;
            color: #6b778c;
        }
    </style>

    <h2>Favorite tasks</h2>

    <form id="favoriteForm">
        <label for="favoriteName">Custom name:</label>
        <input type="text" id="favoriteName" placeholder="Daily" required>

        <label for="favoriteTask">Task (ex. XYZ-123):</label>
        <input type="text" id="favoriteTask" placeholder="[XYZ-123] Daily meeting" required>

        <button type="submit" id="addFavoriteBtn">Add favorite</button>
    </form>

    <section class="favorites-section">
        <div class="favorites-header">Saved</div>
        <div id="favoritesList" class="favorites-list"></div>
    </section>
`

const favoriteRowTemplate = document.createElement('template');
favoriteRowTemplate.innerHTML = `
    <div class="favorite-row">
        <div class="favorite-info">
            <span class="favorite-name"></span>
            <span class="favorite-task"></span>
        </div>
        <button type="button" class="action-btn delete-btn" title="Delete favorite">🗑️</button>
    </div>
`

class TrackerFavorites extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.appendChild(template.content.cloneNode(true));

        this.cacheDOM();
        this.bindEvents();
    }

    connectedCallback() {
        this.renderList();
    }

    cacheDOM() {
        this.form = this.shadowRoot.getElementById('favoriteForm');
        this.nameInput = this.shadowRoot.getElementById('favoriteName');
        this.taskInput = this.shadowRoot.getElementById('favoriteTask');
        this.favoritesList = this.shadowRoot.getElementById('favoritesList');
    }

    bindEvents() {
        this.form.addEventListener('submit', (e) => this.addFavorite(e));
        this.favoritesList.addEventListener('click', (e) => {
            const deleteBtn = e.target.closest('.delete-btn');
            if (deleteBtn) {
                this.deleteFavorite(Number(deleteBtn.dataset.index));
            }
        });
    }

    addFavorite(e) {
        e.preventDefault();

        const name = this.nameInput.value.trim();
        const task = this.taskInput.value.trim();

        if (!name || !task) {
            return;
        }

        const favorites = getFavoriteTasks();
        favorites.push({ name, task });
        saveFavoriteTasks(favorites);

        this.form.reset();
        this.nameInput.focus();
        this.onChange();
    }

    deleteFavorite(index) {
        const favorites = getFavoriteTasks();
        const favorite = favorites[index];

        if (!favorite || !confirm(`Delete favorite "${favorite.name}"?`)) {
            return;
        }

        favorites.splice(index, 1);
        saveFavoriteTasks(favorites);
        this.onChange();
    }

    onChange() {
        this.renderList();
        EventBus.emit(EVENTS.favoritesChanged);
    }

    renderList() {
        this.favoritesList.innerHTML = '';

        getFavoriteTasks().forEach((favorite, index) => {
            const row = favoriteRowTemplate.content.cloneNode(true);
            row.querySelector('.favorite-name').textContent = favorite.name;
            row.querySelector('.favorite-task').textContent = favorite.task;
            row.querySelector('.favorite-task').title = favorite.task;
            row.querySelector('.delete-btn').dataset.index = index;

            this.favoritesList.appendChild(row);
        });
    }
}

window.customElements.define('tracker-favorites', TrackerFavorites);
