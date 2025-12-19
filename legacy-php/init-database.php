<?php
require_once 'config.php';

echo "Инициализация базы данных...\n";

try {
    $pdo = getDbConnection();
    
    // Удаляем существующие таблицы
    $pdo->exec("DROP TABLE IF EXISTS physical_loans");
    $pdo->exec("DROP TABLE IF EXISTS physical_books");
    
    // Создание таблицы physical_books
    $pdo->exec("
        CREATE TABLE physical_books (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            inventory_number VARCHAR(50) UNIQUE NOT NULL,
            title VARCHAR(255) NOT NULL,
            author VARCHAR(255) NOT NULL,
            year INTEGER NOT NULL,
            location VARCHAR(100) NOT NULL,
            status VARCHAR(20) DEFAULT 'available' CHECK(status IN ('available', 'borrowed', 'lost'))
        )
    ");
    
    echo "✓ Таблица physical_books создана\n";
    
    // Создание таблицы physical_loans
    $pdo->exec("
        CREATE TABLE physical_loans (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            book_id INTEGER NOT NULL,
            reader_card VARCHAR(50) NOT NULL,
            date_taken DATE NOT NULL,
            date_returned DATE,
            FOREIGN KEY (book_id) REFERENCES physical_books(id)
        )
    ");
    
    echo "✓ Таблица physical_loans создана\n";
    
    // Заполнение тестовыми данными
    $books = [
        ['LIB-2024-001', 'Мастер и Маргарита', 'Булгаков М.А.', 1966, 'Секция А, стеллаж 5, полка 3', 'available'],
        ['LIB-2024-002', 'Война и мир', 'Толстой Л.Н.', 1869, 'Секция А, стеллаж 3, полка 1', 'available'],
        ['LIB-2024-003', 'Преступление и наказание', 'Достоевский Ф.М.', 1866, 'Секция А, стеллаж 4, полка 2', 'borrowed'],
        ['LIB-2024-004', 'Евгений Онегин', 'Пушкин А.С.', 1833, 'Секция А, стеллаж 2, полка 4', 'available'],
        ['LIB-2024-005', 'Анна Каренина', 'Толстой Л.Н.', 1877, 'Секция А, стеллаж 3, полка 2', 'available'],
        ['ENG-2024-001', 'Clean Code', 'Robert C. Martin', 2008, 'Зал иностранной литературы, стеллаж 12', 'available'],
        ['ENG-2024-002', 'The Pragmatic Programmer', 'Andrew Hunt', 1999, 'Зал иностранной литературы, стеллаж 12', 'available'],
        ['ENG-2024-003', 'Design Patterns', 'Gang of Four', 1994, 'Зал иностранной литературы, стеллаж 13', 'borrowed'],
        ['SCI-2024-001', 'Краткая история времени', 'Стивен Хокинг', 1988, 'Научный отдел, стеллаж 7', 'available'],
        ['SCI-2024-002', 'Космос', 'Карл Саган', 1980, 'Научный отдел, стеллаж 8', 'available'],
        ['FIC-2024-001', '1984', 'Джордж Оруэлл', 1949, 'Секция Б, стеллаж 15', 'available'],
        ['FIC-2024-002', 'О дивный новый мир', 'Олдос Хаксли', 1932, 'Секция Б, стеллаж 15', 'available'],
        ['FIC-2024-003', 'Граф Монте-Кристо', 'Александр Дюма', 1844, 'Секция Б, стеллаж 10', 'available'],
        ['HIS-2024-001', 'История России', 'С.М. Соловьев', 1851, 'Исторический отдел, стеллаж 20', 'available'],
        ['HIS-2024-002', 'От Руси к России', 'Л.Н. Гумилев', 1992, 'Исторический отдел, стеллаж 21', 'borrowed'],
        ['POE-2024-001', 'Избранное', 'Сергей Есенин', 1925, 'Поэзия, стеллаж 1, полка 5', 'available'],
        ['POE-2024-002', 'Стихотворения', 'Марина Цветаева', 1910, 'Поэзия, стеллаж 2, полка 3', 'available'],
        ['CHI-2024-001', 'Гарри Поттер и философский камень', 'Дж. К. Роулинг', 1997, 'Детская литература, стеллаж 30', 'available'],
        ['CHI-2024-002', 'Маленький принц', 'Антуан де Сент-Экзюпери', 1943, 'Детская литература, стеллаж 31', 'borrowed'],
        ['PHI-2024-001', 'Так говорил Заратустра', 'Фридрих Ницше', 1883, 'Философия, стеллаж 40', 'available'],
        ['PHI-2024-002', 'Бытие и время', 'Мартин Хайдеггер', 1927, 'Философия, стеллаж 41', 'available'],
    ];
    
    $stmt = $pdo->prepare("
        INSERT INTO physical_books (inventory_number, title, author, year, location, status)
        VALUES (?, ?, ?, ?, ?, ?)
    ");
    
    foreach ($books as $book) {
        $stmt->execute($book);
    }
    
    echo "✓ Добавлено " . count($books) . " книг\n";
    
    // Добавление тестовых выдач
    $loans = [
        [3, 'R-12345', '2024-03-01', null], // Не возвращена
        [8, 'R-67890', '2024-03-05', null], // Не возвращена
        [15, 'STUDENT-2024-001', '2024-02-15', null], // Просрочена
        [19, 'STUDENT-2024-002', '2024-02-20', null], // Просрочена
        [1, 'R-11111', '2024-02-01', '2024-02-15'], // Возвращена
        [2, 'R-22222', '2024-02-10', '2024-02-25'], // Возвращена
    ];
    
    $stmt = $pdo->prepare("
        INSERT INTO physical_loans (book_id, reader_card, date_taken, date_returned)
        VALUES (?, ?, ?, ?)
    ");
    
    foreach ($loans as $loan) {
        $stmt->execute($loan);
    }
    
    echo "✓ Добавлено " . count($loans) . " записей о выдачах\n";
    echo "\n✅ База данных успешно инициализирована!\n";
    echo "\nПримеры данных:\n";
    echo "- Инвентарные номера: LIB-2024-001, ENG-2024-001, SCI-2024-001\n";
    echo "- Читательские билеты: R-12345, R-67890, STUDENT-2024-001\n";
    
} catch (PDOException $e) {
    echo "❌ Ошибка: " . $e->getMessage() . "\n";
    exit(1);
}
