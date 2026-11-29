# Скриншоты панелей

Добавляйте скриншоты интерфейса в эту папку. Рекомендуемый формат — PNG с одинаковым соотношением сторон (например, 1600 × 1000 px).

Используемые имена файлов:

- `employee_dashboard.png` — основная панель
- `sessions.png` — сессии
- `orders.png` — заказы
- `inventory.png` — склад
- `finance.png` — финансы
- `cash.png` — касса
- `shifts.png` — смены
- `workplaces.png` — рабочие места
- `products.png` — продукты
- `customers.png` — клиенты
- `reports.png` — отчёты
- `users.png` — пользователи и роли

После добавления файла соответствующая кнопка или пункт мобильного списка начнёт показывать изображение автоматически.

## Сейчас на сайте

- `hall-map-dark.webp` / `.png` — карта зала, главный экран (`index.html` → `.hero-shot`).
- `employee_dashboard.webp`, `sessia.webp`, `finances.webp` — вкладки «Əsas panel», «Sessiyalar», «Maliyyə» в `#showcase`.

Название клуба-клиента показывать нельзя: на `employee_dashboard` и `finances` логотип и название заменены на «Demo Klub», имя сотрудника — на «Menecer»/«Administrator». Новые скриншоты проверяйте так же (логотип, название, имена, телефоны).

Остальные вкладки закомментированы в `index.html` (`TODO(showcase)`). Чтобы вернуть вкладку: положите скриншот сюда, поправьте путь в `script.js` → `SHOWCASE` и раскомментируйте `<option>` и `<button>`.
