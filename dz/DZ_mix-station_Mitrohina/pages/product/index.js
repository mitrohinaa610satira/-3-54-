import { ProductComponent } from "../../components/product/index.js";
import { ModelViewerComponent } from "../../components/model-viewer/index.js";
import { MiniSetComponent } from "../../components/mini-set/index.js";
import { BackButtonComponent } from "../../components/back-button/index.js";
// Импортируем MainPage для кнопки "Назад". main/index.js, в свою очередь,
// импортирует ProductPage отсюда — это взаимная (циклическая) зависимость,
// но она безопасна: класс используется только внутри обработчика клика,
// то есть уже после того, как оба модуля полностью загрузились.
import { MainPage } from "../main/index.js";

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    get pageRoot() {
        return document.getElementById('product-page');
    }

    getData() {
        const releases = [
            {
                id: 1,
                src: "images/night-city.svg",
                title: "Ночной город",
                artist: "Alex Mirage",
                genre: "synthwave",
                rawTags: ["synthwave", "", "retro", null, "night drive", 0],
                listenerRatings: [5, 4, 5, 3, 5, 4, 2],
                fullText: "Атмосферный синтвейв-плейлист для долгих ночных поездок по городу: неоновые басы, ретро-драм-машины и обволакивающие пэды. Собран специально для тех, кто любит слушать музыку, глядя в окно машины на городские огни.",
                tracks: [
                    { title: "Неоновые улицы", duration: "3:42" },
                    { title: "Отражения в стекле", duration: "4:05" },
                    { title: "Полночный заезд", duration: "3:18" },
                    { title: "До рассвета", duration: "4:51" },
                ]
            },
            {
                id: 2,
                src: "images/morning-charge.svg",
                title: "Утренний заряд",
                artist: "Soleil Beats",
                genre: "energetic pop",
                rawTags: ["pop", "morning", false, "energy", undefined, ""],
                listenerRatings: [5, 5, 4, 4, 3, 1],
                fullText: "Бодрый поп-плейлист, чтобы проснуться и зарядиться энергией с самого утра. Яркие биты, позитивные мелодии и лёгкие вокальные хуки — отличный саундтрек для утренней пробежки или сборов на учёбу.",
                tracks: [
                    { title: "Солнечный будильник", duration: "2:58" },
                    { title: "Первый глоток кофе", duration: "3:12" },
                    { title: "На позитиве", duration: "3:30" },
                    { title: "Вперёд за день", duration: "2:47" },
                ]
            },
            {
                id: 3,
                src: "images/road-home.svg",
                title: "Дорога домой",
                artist: "Fjord",
                genre: "indie rock",
                rawTags: ["indie", 0, "guitar", "", "road", null],
                listenerRatings: [4, 4, 5, 3, 2, 3, 5],
                fullText: "Альбом инди-рок-группы Fjord о долгом пути домой: гитарные риффы, тёплый аналоговый звук и ностальгические тексты о дороге, которую проходишь снова и снова, возвращаясь к себе.",
                tracks: [
                    { title: "Шоссе", duration: "4:20" },
                    { title: "Огни на горизонте", duration: "3:55" },
                    { title: "Старая карта", duration: "4:08" },
                    { title: "Почти дома", duration: "5:02" },
                ]
            },
            {
                id: 4,
                src: "images/acoustic-window.svg",
                title: "Акустика у окна",
                artist: "Lina Moon",
                genre: "acoustic",
                rawTags: ["acoustic", "chill", "", false, "evening"],
                listenerRatings: [5, 3, 4, 5, 4, 2, 1],
                fullText: "Спокойный акустический плейлист: живая гитара, минимум обработки и тёплый вокал Lina Moon. Хорошо подходит для тихого вечера, чтения книги или занятий, требующих концентрации.",
                tracks: [
                    { title: "Дождь за окном", duration: "3:21" },
                    { title: "Тихий вечер", duration: "3:47" },
                    { title: "Страницы", duration: "2:59" },
                    { title: "Свеча", duration: "4:14" },
                ]
            },
            {
                id: 5,
                src: "images/street-rhythm.svg",
                title: "Ритм улиц",
                artist: "Nova Tape",
                genre: "hip-hop",
                rawTags: ["hip-hop", null, "street", "beats", 0, ""],
                listenerRatings: [3, 4, 5, 5, 2, 4, 1],
                fullText: "Альбом Nova Tape с плотными битами и уличной атмосферой большого города. Семплы, скретчи и уверенный читки — для тех, кто заряжается энергией улиц.",
                tracks: [
                    { title: "Асфальт", duration: "3:05" },
                    { title: "Квартал", duration: "2:51" },
                    { title: "Бит с района", duration: "3:34" },
                    { title: "Ночной эфир", duration: "3:48" },
                ]
            },
        ];
        return releases.find((t) => t.id === this.id) || releases[0];
    }

    get pageRootWrapper() {
        return document.getElementById('product-page-wrapper');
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

    render() {
        this.parent.innerHTML = '';
        const html = this.getHTML();
        this.parent.insertAdjacentHTML('beforeend', html);

        const backButton = new BackButtonComponent(this.pageRootWrapper);
        backButton.render(this.clickBack.bind(this));

        const data = this.getData();
        const product = new ProductComponent(this.pageRoot);
        product.render(data);

        // 3D-модель рядом с обложкой и блок мини-сета
        const modelViewer = new ModelViewerComponent(document.getElementById('model-slot'));
        modelViewer.render('models/vinyl.glb');

        const miniSet = new MiniSetComponent(document.getElementById('mini-set-slot'), data.tracks);
        miniSet.render();
    }
}
