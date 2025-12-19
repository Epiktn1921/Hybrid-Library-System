// API Configuration
const API_BASE_URL = "http://localhost:3000/api"
const PHP_BASE_URL = "http://localhost:8080"

// Tab switching functionality
document.addEventListener("DOMContentLoaded", () => {
  initializeTabs()
  initializePhysicalBooksSearch()
  loadDigitalResources()
  loadAdminReport()
})

function initializeTabs() {
  const tabButtons = document.querySelectorAll(".tab-button")
  const tabContents = document.querySelectorAll(".tab-content")

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const tabName = button.dataset.tab

      // Remove active class from all buttons and contents
      tabButtons.forEach((btn) => btn.classList.remove("active"))
      tabContents.forEach((content) => content.classList.remove("active"))

      // Add active class to clicked button and corresponding content
      button.classList.add("active")
      document.getElementById(`${tabName}-tab`).classList.add("active")
    })
  })
}

// Physical Books Search
function initializePhysicalBooksSearch() {
  const searchBtn = document.getElementById("search-btn")
  const searchAuthor = document.getElementById("search-author")
  const searchInventory = document.getElementById("search-inventory")

  searchBtn.addEventListener("click", () => {
    const author = searchAuthor.value.trim()
    const inventory = searchInventory.value.trim()

    if (!author && !inventory) {
      alert("Пожалуйста, введите автора или инвентарный номер")
      return
    }

    searchPhysicalBooks(author, inventory)
  })

  // Enter key support
  ;[searchAuthor, searchInventory].forEach((input) => {
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        searchBtn.click()
      }
    })
  })
}

async function searchPhysicalBooks(author, inventory) {
  const resultsDiv = document.getElementById("physical-results")
  resultsDiv.innerHTML = '<div class="loading"><div class="spinner"></div><p>Поиск книг...</p></div>'

  try {
    let url = `${API_BASE_URL}/physical/books?`
    if (author) url += `author=${encodeURIComponent(author)}`
    if (inventory) url += `inventory=${encodeURIComponent(inventory)}`

    const response = await fetch(url)
    const data = await response.json()

    if (data.books && data.books.length > 0) {
      displayPhysicalBooks(data.books)
    } else {
      resultsDiv.innerHTML = '<p class="placeholder">Книги не найдены</p>'
    }
  } catch (error) {
    console.error("Error searching books:", error)
    resultsDiv.innerHTML =
      '<p class="placeholder" style="color: red;">Ошибка при поиске книг. Проверьте подключение к серверу.</p>'
  }
}

function displayPhysicalBooks(books) {
  const resultsDiv = document.getElementById("physical-results")
  resultsDiv.innerHTML = books
    .map(
      (book) => `
        <div class="book-card">
            <div class="book-title">${book.title}</div>
            <p class="book-info"><strong>Автор:</strong> ${book.author}</p>
            <p class="book-info"><strong>Год:</strong> ${book.year}</p>
            <p class="book-info"><strong>Инвентарный номер:</strong> ${book.inventory_number}</p>
            <p class="book-info"><strong>Местоположение:</strong> ${book.location}</p>
            <span class="status-badge status-${book.status}">${getStatusText(book.status)}</span>
            ${
              book.status === "available"
                ? `
                <button class="btn" onclick="loanBook('${book.inventory_number}')">📖 Выдать книгу</button>
            `
                : ""
            }
        </div>
    `,
    )
    .join("")
}

function getStatusText(status) {
  const statusMap = {
    available: "Доступна",
    borrowed: "Выдана",
    lost: "Утеряна",
  }
  return statusMap[status] || status
}

async function loanBook(inventoryNumber) {
  const readerCard = prompt("Введите номер читательского билета:")
  if (!readerCard) return

  try {
    const response = await fetch(`${API_BASE_URL}/physical/loan`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        inventory_number: inventoryNumber,
        reader_card: readerCard,
      }),
    })

    const result = await response.json()
    if (result.success) {
      alert("Книга успешно выдана!")
      // Refresh search results
      document.getElementById("search-btn").click()
    } else {
      alert("Ошибка: " + result.message)
    }
  } catch (error) {
    console.error("Error loaning book:", error)
    alert("Ошибка при выдаче книги")
  }
}

// Digital Resources
async function loadDigitalResources() {
  const resultsDiv = document.getElementById("digital-results")
  resultsDiv.innerHTML = '<div class="loading"><div class="spinner"></div><p>Загрузка ресурсов...</p></div>'

  try {
    const response = await fetch(`${API_BASE_URL}/digital/resources`)
    const data = await response.json()

    if (data.resources && data.resources.length > 0) {
      displayDigitalResources(data.resources)
    } else {
      resultsDiv.innerHTML = '<p class="placeholder">Цифровые ресурсы пока не добавлены</p>'
    }
  } catch (error) {
    console.error("Error loading digital resources:", error)
    resultsDiv.innerHTML = '<p class="placeholder" style="color: red;">Ошибка загрузки. API еще не реализован.</p>'
  }
}

function displayDigitalResources(resources) {
  const resultsDiv = document.getElementById("digital-results")
  resultsDiv.innerHTML = resources
    .map(
      (resource) => `
        <div class="resource-card">
            <div class="resource-title">${resource.title}</div>
            <p class="resource-info"><strong>Автор:</strong> ${resource.author}</p>
            <p class="resource-info"><strong>Формат:</strong> ${resource.format.toUpperCase()}</p>
            <p class="resource-info"><strong>Размер:</strong> ${formatFileSize(resource.fileSize)}</p>
            <p class="resource-info"><strong>Теги:</strong> ${resource.tags.join(", ")}</p>
            <button class="btn" onclick="downloadResource('${resource._id}')">⬇️ Скачать</button>
        </div>
    `,
    )
    .join("")
}

function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + " B"
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
  return (bytes / (1024 * 1024)).toFixed(1) + " MB"
}

async function downloadResource(resourceId) {
  try {
    const response = await fetch(`${API_BASE_URL}/digital/download`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        resourceId: resourceId,
        userId: "guest", // TODO: implement authentication
      }),
    })

    const result = await response.json()
    if (result.success) {
      alert("Скачивание начато! (В реальной системе здесь была бы ссылка на файл)")
    }
  } catch (error) {
    console.error("Error downloading resource:", error)
    alert("Ошибка при скачивании")
  }
}

// Admin Panel - Load XSLT Report
function loadAdminReport() {
  const iframe = document.getElementById("admin-frame")
  iframe.src = `${PHP_BASE_URL}/report.php?type=overdue`
}
