// Функции домашнего задания (варианты: фамилия на «М» -> 2.8, имя на «А» -> 1.1 и 1.10).
// Все названия связаны с темой приложения: музыкальные релизы, треки, оценки слушателей.

/**
 * Задание 1.10. erase: очищает массив от нежелательных значений
 * (false, undefined, пустые строки, ноль, null).
 * В приложении: чистим список жанровых тегов релиза, в котором при заполнении
 * каталога остались пустые ячейки.
 */
export function eraseEmptyTags(rawTags) {
    const cleanTags = [];
    for (const tag of rawTags) {
        if (tag) {
            cleanTags.push(tag);
        }
    }
    return cleanTags;
}

/**
 * Задание 1.1. concatenate: склеивает массив строк по разделителю.
 * В приложении: строка с жанрами релиза и строка-цепочка названий треков сета.
 */
export function joinTrackTitles(titles, separator) {
    let line = '';
    for (let i = 0; i < titles.length; i++) {
        line += titles[i];
        if (i < titles.length - 1) {
            line += separator;
        }
    }
    return line;
}

/**
 * Задание 2.8. Сумма всех уникальных элементов массива.
 * Уникальные это те оценки, которые встречаются ровно один раз.
 * В приложении: «сумма редких оценок» слушателей релиза.
 */
export function sumUniqueRatings(listenerRatings) {
    const ratingCounts = new Map();
    for (const rating of listenerRatings) {
        ratingCounts.set(rating, (ratingCounts.get(rating) || 0) + 1);
    }

    let uniqueSum = 0;
    for (const [rating, count] of ratingCounts) {
        if (count === 1) {
            uniqueSum += rating;
        }
    }
    return uniqueSum;
}

/**
 * Цикл с постусловием, не по счётчику: набираем треки в мини-сет,
 * пока суммарная длительность не дойдёт до нужного времени.
 * Условие продолжения зависит от накопленного времени, а не от номера шага.
 * Треки берутся по кругу, поэтому сет можно собрать и длиннее самого релиза.
 */
export function buildMiniSet(tracks, targetMinutes) {
    const targetSeconds = targetMinutes * 60;
    const setTracks = [];
    let totalSeconds = 0;
    let position = 0;

    if (tracks.length === 0) {
        return { setTracks, totalSeconds };
    }

    do {
        const track = tracks[position % tracks.length];
        setTracks.push(track);
        totalSeconds += durationToSeconds(track.duration);
        position++;
    } while (totalSeconds < targetSeconds);

    return { setTracks, totalSeconds };
}

// "3:42" -> 222
export function durationToSeconds(duration) {
    const [minutes, seconds] = duration.split(':').map(Number);
    return minutes * 60 + seconds;
}

// 222 -> "3:42"
export function secondsToDuration(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${String(seconds).padStart(2, '0')}`;
}
