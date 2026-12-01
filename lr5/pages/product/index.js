import { ProductComponent } from "../../components/product/index.js";
import { BackButtonComponent } from "../../components/back-button/index.js";
import { ajax } from "../../modules/ajax.js";
import { stockUrls } from "../../modules/stockUrls.js";
import { FormPage } from "../form/index.js";
// Циклический импорт с main/index.js безопасен: классы используются только
// внутри обработчиков, когда оба модуля уже загружены.
import { MainPage } from "../main/index.js";

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    get pageRoot() {
        return document.getElementById('product-page');
    }

    get pageRootWrapper() {
        return document.getElementById('product-page-wrapper');
    }

    getData() {
        ajax.get(stockUrls.getStockById(this.id), (data, status) => {
            if (status === 200 && data) {
                this.renderData(data);
            } else {
                this.pageRoot.innerHTML =
                    `<p class="empty-state">Карточка не загружена (код ${status}).</p>`;
            }
        });
    }

    renderData(item) {
        const product = new ProductComponent(this.pageRoot);
        product.render(item);
        document.getElementById('edit-button')
            .addEventListener('click', this.clickEdit.bind(this));
    }

    getHTML() {
        return (
            `
                <div class="app-header">
                    <div class="logo">🎧</div>
                    <h1>Mix Station</h1>
                </div>
                <div class="app-container fade-in">
                    <div id="product-page-wrapper"></div>
                    <div id="product-page"></div>
                </div>
            `
        );
    }

    clickBack() {
        const mainPage = new MainPage(this.parent);
        mainPage.render();
    }

    clickEdit() {
        const formPage = new FormPage(this.parent, this.id);
        formPage.render();
    }

    render() {
        this.parent.innerHTML = '';
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());

        const backButton = new BackButtonComponent(this.pageRootWrapper);
        backButton.render(this.clickBack.bind(this));

        this.getData();
    }
}
