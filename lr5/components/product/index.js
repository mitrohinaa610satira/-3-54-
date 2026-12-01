export class ProductComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(data) {
        return (
            `
                <div class="product-hero">
                    <div class="card-img-wrap">
                        <img src="${data.src}" alt="${data.title}">
                        <span class="play-overlay play-overlay-lg">▶</span>
                    </div>
                    <h2>${data.title}</h2>
                    <p>${data.text}</p>
                    <button id="edit-button" class="btn btn-primary" type="button">✎ Редактировать</button>
                </div>
                <footer class="app-footer">
                    <span>ЛР выполнила Митрохина Анастасия Александровна, гр. ИБМ3-54Б</span>
                    <a href="https://github.com/mitrohinaa610satira/-3-54-" target="_blank" rel="noopener noreferrer">⭐ Репозиторий на GitHub</a>
                </footer>
            `
        );
    }

    render(data) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML(data));
    }
}
