import {
    buildMiniSet,
    joinTrackTitles,
    secondsToDuration
} from "../../modules/playlistTools.js";

// Блок «Собрать мини-сет»: пользователь вводит, сколько минут музыки нужно,
// а приложение набирает треки релиза, пока не наберётся это время.
export class MiniSetComponent {
    constructor(parent, tracks) {
        this.parent = parent;
        this.tracks = tracks;
    }

    getHTML() {
        return (
            `
                <div class="mini-set">
                    <h3>Мини-сет на заданное время</h3>
                    <p class="mini-set-lead">Сколько минут музыки нужно? Треки подбираются по кругу, пока не наберётся время.</p>
                    <div class="mini-set-form">
                        <input type="number" id="set-minutes" class="search-input" min="1" max="180" value="15">
                        <button id="set-build" class="btn btn-primary" type="button">Собрать сет</button>
                    </div>
                    <div id="set-result" class="set-result"></div>
                </div>
            `
        );
    }

    onBuild() {
        const result = document.getElementById('set-result');
        const minutes = Number(document.getElementById('set-minutes').value);

        if (!Number.isFinite(minutes) || minutes < 1 || minutes > 180) {
            result.innerHTML = '<p class="set-error">Введите число минут от 1 до 180.</p>';
            return;
        }

        const { setTracks, totalSeconds } = buildMiniSet(this.tracks, minutes);
        const titles = setTracks.map((track) => track.title);

        result.innerHTML = `
            <p>В сете ${setTracks.length} трек., общее время ${secondsToDuration(totalSeconds)}.</p>
            <p class="set-chain">${joinTrackTitles(titles, ' → ')}</p>
        `;
    }

    render() {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());
        document.getElementById('set-build').addEventListener('click', this.onBuild.bind(this));
    }
}
