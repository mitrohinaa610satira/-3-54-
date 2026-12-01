import { BackButtonComponent } from "../../components/back-button/index.js";
import { ajax } from "../../modules/ajax.js";
import { stockUrls } from "../../modules/stockUrls.js";
import { MainPage } from "../main/index.js";
import { ProductPage } from "../product/index.js";

// Экранирование значений, чтобы кавычки в данных не ломали разметку формы
const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Страница добавления и редактирования карточки.
// id === null  -> режим добавления (пустые поля)
// id задан     -> режим редактирования (поля заполнены данными из API)
// Кнопки «Сохранить» здесь нет: по заданию она появляется только в ЛР6.
export class FormPage {
    constructor(parent, id = null) {
        this.parent = parent;
        this.id = id;
    }

    get pageRoot() {
        return document.getElementById('form-page');
    }

    get pageRootWrapper() {
        return document.getElementById('form-page-wrapper');
    }

    getHTML() {
        const title = this.id === null ? 'Новая карточка' : 'Редактирование карточки';
        return (
            `
                <div class="app-header">
                    <div class="logo">🎧</div>
                    <h1>Mix Station</h1>
                </div>
                <div class="app-container fade-in">
                    <div id="form-page-wrapper"></div>
                    <div class="form-card">
                        <h2>${title}</h2>
                        <div id="form-page"></div>
                    </div>
                </div>
            `
        );
    }

    getFormHTML(data) {
        return (
            `
                <form id="stock-form" onsubmit="return false;">
                    <div class="mb-3">
                        <label for="field-title" class="form-label">Название</label>
                        <input type="text" id="field-title" class="form-control" value="${esc(data.title)}">
                    </div>
                    <div class="mb-3">
                        <label for="field-src" class="form-label">Ссылка на обложку</label>
                        <input type="text" id="field-src" class="form-control" value="${esc(data.src)}">
                    </div>
                    <div class="mb-3">
                        <label for="field-text" class="form-label">Описание</label>
                        <textarea id="field-text" class="form-control" rows="6">${esc(data.text)}</textarea>
                    </div>
                </form>
            `
        );
    }

    renderForm(data) {
        this.pageRoot.innerHTML = this.getFormHTML(data);
    }

    getData() {
        ajax.get(stockUrls.getStockById(this.id), (data, status) => {
            if (status === 200 && data) {
                this.renderForm(data);
            } else {
                this.pageRoot.innerHTML =
                    `<p class="empty-state">Карточка не загружена (код ${status}).</p>`;
            }
        });
    }

    clickBack() {
        if (this.id === null) {
            new MainPage(this.parent).render();
        } else {
            new ProductPage(this.parent, this.id).render();
        }
    }

    render() {
        this.parent.innerHTML = '';
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());

        const backButton = new BackButtonComponent(this.pageRootWrapper);
        backButton.render(this.clickBack.bind(this));

        if (this.id === null) {
            this.renderForm({ title: '', src: '', text: '' });
        } else {
            this.getData();
        }
    }
}
