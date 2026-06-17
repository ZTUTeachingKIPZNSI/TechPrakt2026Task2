// ===== ПОШУК НОВИН =====
function createSearch() {
    const container = document.querySelector('.container')
    const searchHTML = `
      <div class="search-bar">
        <input type="text" id="searchInput" placeholder="🔍 Пошук новин..." />
      </div>
    `
    container.insertAdjacentHTML('afterbegin', searchHTML)
  
    const searchInput = document.getElementById('searchInput')
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase()
      const cards = document.querySelectorAll('.news-grid .card')
      cards.forEach(card => {
        const title = card.querySelector('h2').textContent.toLowerCase()
        const text = card.querySelector('p').textContent.toLowerCase()
        card.style.display = (title.includes(query) || text.includes(query)) ? 'block' : 'none'
      })
    })
  }
  
  // ===== ФІЛЬТР ПО ТЕГАХ =====
  function createFilter() {
    const sectionTitle = document.querySelector('.section-title')
    const filterHTML = `
      <div class="filter-bar">
        <button class="filter-btn active" data-tag="all">Всі</button>
        <button class="filter-btn" data-tag="tag--blue">Технології</button>
        <button class="filter-btn" data-tag="tag--green">Наука</button>
        <button class="filter-btn" data-tag="tag--yellow">Спорт</button>
        <button class="filter-btn" data-tag="tag--red">Інше</button>
      </div>
    `
    sectionTitle.insertAdjacentHTML('afterend', filterHTML)
  
    const buttons = document.querySelectorAll('.filter-btn')
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'))
        btn.classList.add('active')
  
        const tag = btn.dataset.tag
        const cards = document.querySelectorAll('.news-grid .card')
        cards.forEach(card => {
          if (tag === 'all') {
            card.style.display = 'block'
          } else {
            card.style.display = card.querySelector('.' + tag) ? 'block' : 'none'
          }
        })
      })
    })
  }
  
  // ===== КНОПКА ВГОРУ =====
  function createScrollTop() {
    const btn = document.createElement('button')
    btn.className = 'scroll-top'
    btn.textContent = '↑'
    document.body.appendChild(btn)
  
    window.addEventListener('scroll', () => {
      btn.style.display = window.scrollY > 300 ? 'block' : 'none'
    })
  
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })

    // темна тема
    const darkBtn = document.getElementById('darkToggle')
    darkBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark')
        darkBtn.textContent = document.body.classList.contains('dark') ? '☀️ Світла тема' : '🌙 Темна тема'
    })
  }
  
  // ===== ЗАПУСК =====
  document.addEventListener('DOMContentLoaded', () => {
    createSearch()
    createFilter()
    createScrollTop()
  })