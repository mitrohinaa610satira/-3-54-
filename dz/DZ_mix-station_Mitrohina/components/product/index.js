import { eraseEmptyTags, joinTrackTitles, sumUniqueRatings } from "../../modules/playlistTools.js";

export class ProductComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getTracksHTML(tracks) {
        return tracks.map((track, index) => (
            `
                <li class="track-row">
                    <span class="track-number">${index + 1}</span>
                    <span class="track-name">${track.title}</span>
                    <span class="track-duration">${track.duration}</span>
                </li>
            `
        )).join('');
    }

    getHTML(data) {
        // Теги в каталоге заполнены с пропусками: чистим их и склеиваем в одну строку
        const releaseTags = joinTrackTitles(eraseEmptyTags(data.rawTags), ' · ');
        // Сумма оценок, которые поставил ровно один слушатель
        const rareRatingsSum = sumUniqueRatings(data.listenerRatings);

        return (
            `
                <div class="product-hero">
                    <div class="media-row">
                        <div class="card-img-wrap media-cover">
                            <img src="${data.src}" alt="${data.title}">
                            <span class="play-overlay play-overlay-lg">▶</span>
                        </div>
                        <div id="model-slot" class="media-model"></div>
                    </div>

                    <h2>${data.title}</h2>
                    <p class="product-meta">${data.artist} · ${data.genre}</p>
                    <p>${data.fullText}</p>

                    <div class="release-stats">
                        <div class="stat-item">
                            <span class="stat-label">Теги релиза</span>
                            <span class="stat-value" id="release-tags">${releaseTags}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Сумма редких оценок</span>
                            <span class="stat-value" id="rare-ratings">${rareRatingsSum}</span>
                        </div>
                    </div>

                    <ul class="tracklist">
                        ${this.getTracksHTML(data.tracks)}
                    </ul>

                    <div id="mini-set-slot"></div>
                </div>
                <footer class="app-footer">
                    <span>ДЗ выполнила Митрохина Анастасия Александровна, гр. ИБМ3-54Б</span>
                    <a href="https://github.com/mitrohinaa610satira/-3-54-" target="_blank" rel="noopener noreferrer">⭐ Репозиторий на GitHub</a>
                </footer>
            `
        );
    }

    render(data) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML(data));
    }
}
