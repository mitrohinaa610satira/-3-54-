// Работа с API через fetch. Каждый метод возвращает Promise с объектом
// { data, status, ok }. Если сервер недоступен, fetch отклоняет промис,
// и ошибку нужно ловить через catch или try/catch.
class Ajax {
    async request(url, options = {}) {
        const response = await fetch(url, options);

        // Тело ответа может быть пустым (например, при DELETE код 204)
        const text = await response.text();
        let data = null;
        if (text) {
            try {
                data = JSON.parse(text);
            } catch (e) {
                console.error('Ошибка разбора JSON:', e);
            }
        }

        return { data, status: response.status, ok: response.ok };
    }

    get(url) {
        return this.request(url);
    }

    post(url, body) {
        return this.request(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
    }

    patch(url, body) {
        return this.request(url, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
    }

    delete(url) {
        return this.request(url, { method: 'DELETE' });
    }
}

export const ajax = new Ajax();
