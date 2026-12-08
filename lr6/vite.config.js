// Собранный фронтенд кладём в папку public, откуда его раздаёт сервер из ЛР4.
// Файлы из папки static (картинки) копируются в сборку как есть.
export default {
    publicDir: 'static',
    build: {
        outDir: './public',
        emptyOutDir: true,
    },
};
