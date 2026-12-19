# Nice Gadgets

[Відкрити магазин](https://serhiikharyponcuk.github.io/phone-catalog/) · [Практикум React](https://serhiikharyponcuk.github.io/phone-catalog/lesson.html) · [Посібник](https://serhiikharyponcuk.github.io/phone-catalog/guide.html) · [Завантажити PDF](https://serhiikharyponcuk.github.io/phone-catalog/nice-gadgets-guide.pdf)

Каталог телефонів, планшетів і годинників на **React 19 та Vite**. Переглядай фото, вибирай колір і пам’ять, сортуй моделі й порівнюй ціни. Додай два пристрої до кошика й зміни кількість, щоб побачити, як React оновлює загальну суму.

[![Головна сторінка Nice Gadgets](docs/desktop.png)](https://serhiikharyponcuk.github.io/phone-catalog/)

## З чого почати

Відкрий [«Від кліку до кошика»](https://serhiikharyponcuk.github.io/phone-catalog/guide.html). Перший дослід можна виконати в браузері. Спробуй додати два сріблясті телефони й один золотистий. Чому в кошику два рядки, а біля значка сумки видно цифру 3?

Для групового заняття є [три плани по 45 хвилин](https://serhiikharyponcuk.github.io/phone-catalog/guide.html#class-one), [робочий аркуш](https://serhiikharyponcuk.github.io/phone-catalog/guide.html#worksheet) і [підказки до кожної вправи](docs/lesson.md). Для друку окремого аркуша учня вибери сторінку 11 у PDF.

## Практикум для уроку

У **Зразку** виконай розминку з підказками над карткою й простеж за змінами в блоці **Поточний стан**. Перемкнися на **Мій код**, щоб випробувати власну реалізацію локально. Кожна з шести вправ показує файл, номер `TODO`, підказку й очікуваний результат.

Бібліотека `store2` запам’ятовує вибрану вправу, позначки пройдених перевірок і відповіді на робочому аркуші в браузері. Локальний сервер та GitHub Pages зберігають їх окремо. Код вправ редагуй у локальних файлах.

[![Вправа з React про додавання товару в обране](docs/lesson.png)](https://serhiikharyponcuk.github.io/phone-catalog/lesson.html)

## Запуск на комп’ютері

Використовуй Node.js 22 або 24. Для першого запуску виконай у терміналі такі команди.

```bash
git clone https://github.com/SerhiiKharyponcuk/phone-catalog.git
cd phone-catalog
npm ci
npm run lesson
```

Команда відкриє локальну версію уроку. Почни з [першої вправи](src/lesson/shopReducer.js). Після збереження файлу перевіряй результат у локальній вкладці. Онлайн-версія показує останню опубліковану збірку.

| Команда | Що відбувається |
| --- | --- |
| `npm run dev` | Запускає магазин. Шлях `/lesson.html` відкриває практикум на тому самому сервері. |
| `npm run lesson` | Запускає сервер і відкриває практикум у браузері. |
| `npm run build` | Збирає обидві сторінки у `dist`. |
| `npm run preview` | Показує зібраний сайт локально. |

## Як влаштовано магазин

| Файл | На що звернути увагу |
| --- | --- |
| [App.jsx](src/App.jsx) | Як `useDemoShop` зберігає стан у пам’яті вкладки та передає обробники до `Storefront`. |
| [HomePage.jsx](src/HomePage.jsx) | Як номер слайда вибирає потрібне зображення. |
| [CatalogPage.jsx](src/CatalogPage.jsx) | Як сортування і сторінка зберігаються в адресі. |
| [ProductCard.jsx](src/ProductCard.jsx) | Як кнопки отримують дані й обробники через props. |
| [ProductPage.jsx](src/ProductPage.jsx) | Як зміна варіанта товару відкриває іншу галерею. |
| [CartPage.jsx](src/CartPage.jsx) | Як `reduce` обчислює суму з цін і кількостей. |

![Галерея фотографій і вибір конфігурації iPhone](docs/gallery.png)

У магазині кошик і обране зберігаються до перезавантаження вкладки. Оформлення замовлення демонстраційне. У практикумі ви самі додаєте збереження через `localStorage`.

## Публікація та матеріали

Після пушу в `main` [GitHub Actions](https://github.com/SerhiiKharyponcuk/phone-catalog/actions) збирає магазин і практикум та публікує їх на GitHub Pages. Відносні шляхи Vite дозволяють завантажити стилі, шрифти й фотографії з підпапки `/phone-catalog/`.

Основний банер, іконки й фото на головній походять із макета **Phone catalog V2 Original Dark**. Додаткові фотографії, шрифти Mont та навчальні записи походять із [каталогу Mate Academy](https://github.com/mate-academy/react_phone-catalog/tree/cfdfcbe1c00b39aee05a97035c342b1c0c34c842/public). Для цього проєкту дані згруповано за моделями, доповнено позиціями з макета й перевірено шляхи до зображень. [Ліцензія вихідного набору](src/data/LICENSE).
