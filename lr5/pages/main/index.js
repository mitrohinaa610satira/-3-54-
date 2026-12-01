import { ProductCardComponent } from "../../components/product-card/index.js";
import { ProductPage } from "../product/index.js";
import { FormPage } from "../form/index.js";
import { ajax } from "../../modules/ajax.js";
import { stockUrls } from "../../modules/stockUrls.js";

export class MainPage {
    constructor(parent) {
        this.parent = parent;
    }

    get pageRoot() {
        return document.getElementById('main-page');
    }

    get searchInput() {
        return document.getElementById('search-input');
    }

    get emptyState() {
        return document.getElementById('empty-state');
    }

    // Данные приходят с бэкенда по XHR. Если передан title, сервер сам фильтрует
    // карточки по query-параметру: GET /stocks?title=...
    getData(title = '') {
        const url = title ? stockUrls.getStocksByTitle(title) : stockUrls.getStocks();
        ajax.get(url, (data, status) => {
            if (status === 200 && Array.isArray(data)) {
                this.renderData(data);
            } else {
                this.renderError(status);
            }
        });
    }

    getHTML() {
        return (
            `
                <div class="app-header">
                    <div class="logo">🎧</div>
                    <h1>Mix Station</h1>
                </div>
                <div class="app-container fade-in">
                    <p class="page-lead">Подборка плейлистов и альбомов на любое настроение. Нажмите «Слушать»,
                    чтобы открыть страницу релиза.</p>

                    <div class="toolbar">
                        <input
                            type="text"
                            id="search-input"
                            class="search-input"
                            placeholder="🔍 Найти плейлист по названию..."
                        >
                        <button id="add-button" class="btn btn-primary" type="button">+ Добавить</button>
                    </div>

                    <div id="main-page" class="row"></div>
                    <p id="empty-state" class="empty-state" style="display:none;">
                        Ничего не найдено. Попробуйте другой запрос.
                    </p>

                    <footer class="app-footer">
                        <span>ЛР выполнила Митрохина Анастасия Александровна, гр. ИБМ3-54Б</span>
                        <a href="https://github.com/mitrohinaa610satira/-3-54-" target="_blank" rel="noopener noreferrer">⭐ Репозиторий на GitHub</a>
                    </footer>
                </div>
            `
        );
    }

    clickCard(e) {
        const cardId = Number(e.currentTarget.dataset.id);
        const productPage = new ProductPage(this.parent, cardId);
        productPage.render();
    }

    clickAdd() {
        const formPage = new FormPage(this.parent, null);
        formPage.render();
    }

    renderData(items) {
        this.pageRoot.innerHTML = '';
        items.forEach((item) => {
            const productCard = new ProductCardComponent(this.pageRoot);
            productCard.render(item, this.clickCard.bind(this));
        });
        this.emptyState.textContent = 'Ничего не найдено. Попробуйте другой запрос.';
        this.emptyState.style.display = items.length ? 'none' : 'block';
    }

    renderError(status) {
        this.pageRoot.innerHTML = '';
        this.emptyState.textContent = status === 0
            ? 'Не удалось получить данные: сервер недоступен или запрос заблокирован (CORS). Подробности в консоли браузера.'
            : `Сервер вернул ошибку, код ${status}.`;
        this.emptyState.style.display = 'block';
    }

    // Фильтрация: на каждый ввод уходит новый GET-запрос с параметром title
    onSearchInput(e) {
        this.getData(e.target.value.trim());
    }

    render() {
        this.parent.innerHTML = '';
        const html = this.getHTML();
        this.parent.insertAdjacentHTML('beforeend', html);

        this.searchInput.addEventListener('input', this.onSearchInput.bind(this));
        document.getElementById('add-button').addEventListener('click', this.clickAdd.bind(this));

        this.getData();
    }
}
