# [RUS]

# DarkTrack

**DarkTrack** — расширение для Chromium-браузеров, которое добавляет тёмную тему для **Rutor** и **RuTracker**. Расширение адаптирует цвета страниц под тёмное оформление и добавляет переключатель темы непосредственно в меню сайта.

<p align="center">
  <img src="https://i.ibb.co/5xjHvFXn/Dark-Track.png" width="160" alt="DarkTrack logo">
</p>

## Возможности

- Автоматическое применение тёмной темы на поддерживаемых сайтах.
- Адаптация фона, текста, ссылок, границ и элементов форм под тёмную цветовую схему.
- Обработка стилей страниц, включая динамически добавляемые элементы и таблицы стилей.
- Переключатель темы, встроенный в меню сайта и оформленный в соответствии с его интерфейсом.
- Быстрое переключение сочетанием клавиш **Alt + Shift + D**.
- Единое состояние темы для поддерживаемых сайтов и зеркал.
- Кэширование обработанных стилей для более быстрого применения темы при повторном посещении.

## Поддерживаемые сайты

- [Rutor.info](https://rutor.info/)
- [Rutor.is](https://rutor.is/)
- [RuTracker.org](https://rutracker.org/)
- [RuTracker.net](https://rutracker.net/)
- [RuTracker.nl](https://rutracker.nl/)

## Переключение темы

Переключатель добавляется непосредственно в навигацию сайта — отдельная плавающая кнопка или дополнительное окно не используются.

Надпись на переключателе показывает, на какую тему можно переключиться: **«Тёмная тема»** для включения тёмного оформления и **«Светлая тема»** для возврата к обычному оформлению.

Также тему можно переключить сочетанием клавиш **Alt + Shift + D**. Выбранное состояние сохраняется и используется на остальных поддерживаемых сайтах.

## Установка

1. Скачайте репозиторий: **Code → Download ZIP**.
2. Распакуйте архив в удобную папку.
3. Откройте страницу расширений браузера:
   - Google Chrome — `chrome://extensions`
   - Microsoft Edge — `edge://extensions`
4. Включите **Режим разработчика**.
5. Нажмите **Загрузить распакованное расширение**.
6. Выберите папку DarkTrack, в которой находится файл `manifest.json`.

После установки откройте или обновите страницу Rutor или RuTracker. Тёмная тема включена по умолчанию.

## Структура проекта

- `manifest.json` — настройки расширения и список поддерживаемых сайтов.
- `content.js` — применение оформления и добавление переключателя темы.
- `background.js` — фоновая обработка запросов, необходимых для загрузки таблиц стилей.

## Технологии

DarkTrack использует **Manifest V3**, JavaScript, CSS и API расширений Chromium. Для преобразования оформления анализируются стили сайта, а полученные правила сохраняются в локальном кэше браузера.

---

# [ENG]

# DarkTrack

**DarkTrack** is a Chromium browser extension that adds a dark theme to **Rutor** and **RuTracker**. It adapts website colors to a dark appearance and places a theme switch directly in the website navigation.

<p align="center">
  <img src="https://i.ibb.co/5xjHvFXn/Dark-Track.png" width="160" alt="DarkTrack logo">
</p>

## Features

- Automatically applies a dark theme on supported websites.
- Adapts page backgrounds, text, links, borders, and form controls to a dark color scheme.
- Processes website styles, including dynamically added elements and stylesheets.
- Adds a theme switch to the website's own navigation, matching its interface.
- Quick theme switching with **Alt + Shift + D**.
- Shares the selected theme state across supported websites and mirrors.
- Caches processed styles for faster theme application on subsequent visits.

## Supported websites

- [Rutor.info](https://rutor.info/)
- [Rutor.is](https://rutor.is/)
- [RuTracker.org](https://rutracker.org/)
- [RuTracker.net](https://rutracker.net/)
- [RuTracker.nl](https://rutracker.nl/)

## Theme switching

The switch is integrated into the website navigation. DarkTrack does not use a floating button or a separate popup window.

The switch label indicates which theme will be activated next. It lets you switch between the dark appearance and the website's original appearance.

You can also toggle the theme with **Alt + Shift + D**. The selected state is saved and shared across supported websites.

## Installation

1. Download the repository using **Code → Download ZIP**.
2. Extract the archive to a folder.
3. Open your browser's extensions page:
   - Google Chrome — `chrome://extensions`
   - Microsoft Edge — `edge://extensions`
4. Enable **Developer mode**.
5. Click **Load unpacked**.
6. Select the DarkTrack folder containing `manifest.json`.

Open or refresh a Rutor or RuTracker page after installation. The dark theme is enabled by default.

## Project structure

- `manifest.json` — extension configuration and supported website list.
- `content.js` — theme processing and theme switch integration.
- `background.js` — background handling for stylesheet requests.

## Technologies

DarkTrack uses **Manifest V3**, JavaScript, CSS, and the Chromium Extensions API. It analyzes website styles to generate dark-theme rules and stores the processed styles in the browser's local cache.

---

**Created by: [frz](https://github.com/frz13)**

**Repository: [github.com/frz13/DarkTrack](https://github.com/frz13/DarkTrack)**
