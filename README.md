# Гибридная система управления библиотекой

Веб-приложение, демонстрирующее интеграцию современных и "легаси"-технологий через единый интерфейс.

## 🏗️ Архитектура системы

### Компоненты:
- **Legacy Module (PHP)**: SOAP API для управления физическими книгами
- **Modern Module (Node.js)**: REST API для цифровых ресурсов + API Gateway
- **Frontend**: Единый веб-интерфейс на HTML/CSS/JS

## 📦 Технологический стек

- **Backend Legacy**: PHP 7.4+, SQLite/MySQL, ext-soap, XSLT
- **Backend Modern**: Node.js 18+, Express.js, MongoDB/TinyDB
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Интеграция**: SOAP, REST API, XML/XSLT

## 🚀 Быстрый старт

### Предварительные требования

- Node.js 18+
- PHP 7.4+ с расширениями: ext-soap, ext-pdo, ext-sqlite3
- MongoDB (опционально, можно использовать TinyDB)
- Git

### Установка

1. **Клонирование репозитория:**
\`\`\`bash
git clone <your-repo-url>
cd library-management-system
\`\`\`

2. **Настройка Legacy модуля (PHP):**
\`\`\`bash
cd legacy-php
cp .env.example .env
# Отредактируйте .env при необходимости
php init-database.php
\`\`\`

3. **Настройка Modern модуля (Node.js):**
\`\`\`bash
cd ../modern-nodejs
npm install
cp .env.example .env
# Отредактируйте .env при необходимости
npm run init-db
\`\`\`

4. **Запуск приложения:**

В одном терминале (PHP SOAP сервер):
\`\`\`bash
cd legacy-php
php -S localhost:8080
\`\`\`

В другом терминале (Node.js API):
\`\`\`bash
cd modern-nodejs
npm start
\`\`\`

5. **Откройте браузер:**
\`\`\`
http://localhost:3000
\`\`\`

## 📁 Структура проекта

\`\`\`
library-management-system/
├── legacy-php/              # PHP SOAP сервер и легаси-система
│   ├── soap-server.php      # SOAP сервер
│   ├── soap-client.php      # SOAP клиент для тестирования
│   ├── report.php           # XML/XSLT отчеты
│   ├── report.xsl           # XSLT трансформация
│   ├── library.wsdl         # WSDL описание сервиса
│   ├── init-database.php    # Инициализация БД
│   ├── config.php           # Конфигурация
│   └── database.db          # SQLite база данных
│
├── modern-nodejs/           # Node.js REST API
│   ├── src/
│   │   ├── routes/          # API маршруты
│   │   ├── controllers/     # Контроллеры
│   │   ├── services/        # Бизнес-логика
│   │   ├── models/          # Модели данных
│   │   └── config/          # Конфигурация
│   ├── package.json
│   └── server.js            # Точка входа
│
├── frontend/                # Веб-интерфейс
│   ├── index.html
│   ├── styles.css
│   └── app.js
│
└── docs/                    # Документация
    ├── API.md
    └── ARCHITECTURE.md
\`\`\`

## 🔧 Конфигурация

### Legacy PHP (.env)
\`\`\`
DB_TYPE=sqlite
DB_PATH=database.db
SOAP_ENDPOINT=http://localhost:8080/soap-server.php
\`\`\`

### Modern Node.js (.env)
\`\`\`
PORT=3000
DB_TYPE=tinydb
DB_PATH=./data/digital.json
SOAP_URL=http://localhost:8080/soap-server.php
PHP_REPORT_URL=http://localhost:8080/report.php
\`\`\`

## 📚 API Документация

### Node.js REST API

#### Физические книги (проксируется к PHP SOAP)
- `GET /api/physical/books?author=<author>` - Поиск по автору
- `GET /api/physical/books?inventory=<number>` - Поиск по инвентарному номеру
- `POST /api/physical/loan` - Выдать книгу
- `POST /api/physical/return` - Вернуть книгу

#### Цифровые ресурсы
- `GET /api/digital/resources` - Список всех ресурсов
- `POST /api/digital/download` - Скачать ресурс

#### Служебные
- `GET /api/internal/overdue-report` - Отчет о просрочках (XML -> JSON)

### PHP SOAP API

См. `library.wsdl` для полного описания.

## 🧪 Тестирование

\`\`\`bash
# Тестирование SOAP сервера
cd legacy-php
php soap-client.php

# Тестирование REST API
cd modern-nodejs
npm test
\`\`\`

## 📊 База данных

### SQL (Physical Books)
- `physical_books` - Физические книги
- `physical_loans` - История выдач

### MongoDB/TinyDB (Digital Resources)
- `DigitalResource` - Цифровые ресурсы
- `DownloadLog` - Логи скачиваний

## 🎯 План разработки

- [x] День 1-2: Проектирование и настройка
- [ ] День 3: PHP SOAP сервер
- [ ] День 4: XML/XSLT отчеты
- [ ] День 5-6: Node.js REST API
- [ ] День 7: Frontend
- [ ] День 8-9: Интеграция и тестирование
- [ ] День 10: Документация и финализация

## 👥 Авторы

Ваше имя

## 📄 Лицензия

MIT License
