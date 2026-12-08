import { ProductCardComponent } from "../../components/product-card/index.js";
import { ProductPage } from "../product/index.js";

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

    getData() {
        return [
            {
                id: 1,
                src: "images/night-city.svg",
                title: "Ночной город",
                text: "Alex Mirage · synthwave",
                fullText: "Атмосферный синтвейв-плейлист для долгих ночных поездок по городу: неоновые басы, ретро-драм-машины и обволакивающие пэды. Собран специально для тех, кто любит слушать музыку, глядя в окно машины на городские огни."
            },
            {
                id: 2,
                src: "images/morning-charge.svg",
                title: "Утренний заряд",
                text: "Soleil Beats · energetic pop",
                fullText: "Бодрый поп-плейлист, чтобы проснуться и зарядиться энергией с самого утра. Яркие биты, позитивные мелодии и лёгкие вокальные хуки — отличный саундтрек для утренней пробежки или сборов на учёбу."
            },
            {
                id: 3,
                src: "images/road-home.svg",
                title: "Дорога домой",
                text: "Fjord · indie rock",
                fullText: "Альбом инди-рок-группы Fjord о долгом пути домой: гитарные риффы, тёплый аналоговый звук и ностальгические тексты о дороге, которую проходишь снова и снова, возвращаясь к себе."
            },
            {
                id: 4,
                src: "images/acoustic-window.svg",
                title: "Акустика у окна",
                text: "Lina Moon · acoustic",
                fullText: "Спокойный акустический плейлист: живая гитара, минимум обработки и тёплый вокал Lina Moon. Хорошо подходит для тихого вечера, чтения книги или занятий, требующих концентрации."
            },
            {
                id: 5,
                src: "images/street-rhythm.svg",
                title: "Ритм улиц",
                text: "Nova Tape · hip-hop",
                fullText: "Альбом Nova Tape с плотными битами и уличной атмосферой большого города. Семплы, скретчи и уверенный читки — для тех, кто заряжается энергией улиц."
            },
        ];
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

                    <input
                        type="text"
                        id="search-input"
                        class="search-input"
                        placeholder="🔍 Найти плейлист или исполнителя..."
                    >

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

    renderCards(items) {
        this.pageRoot.innerHTML = '';
        items.forEach((item) => {
            const productCard = new ProductCardComponent(this.pageRoot);
            productCard.render(item, this.clickCard.bind(this));
        });
        this.emptyState.style.display = items.length ? 'none' : 'block';
    }

    // Поиск: фильтруем по названию плейлиста и по строке "исполнитель · жанр"
    onSearchInput(e) {
        const query = e.target.value.trim().toLowerCase();
        const data = this.getData();

        if (!query) {
            this.renderCards(data);
            return;
        }

        const filtered = data.filter((item) => (
            item.title.toLowerCase().includes(query) ||
            item.text.toLowerCase().includes(query)
        ));
        this.renderCards(filtered);
    }

    render() {
        this.parent.innerHTML = '';
        const html = this.getHTML();
        this.parent.insertAdjacentHTML('beforeend', html);

        this.renderCards(this.getData());
        this.searchInput.addEventListener('input', this.onSearchInput.bind(this));
    }
}
