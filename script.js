 const bookInput = document.getElementById('bookTitle');
    const genreSelect = document.getElementById('genre');
    const genreList = document.getElementById('genreList');

    function getBooks() {
      return JSON.parse(localStorage.getItem('genreBooks') || '[]');
    }

    function saveBooks(list) {
      localStorage.setItem('genreBooks', JSON.stringify(list));
    }

    function addBook() {
      const title = bookInput.value.trim();
      const genre = genreSelect.value;
      if (!title || !genre) return;

      const books = getBooks();
      books.push({ title, genre });
      saveBooks(books);
      renderGenres();
      clearInputs();
    }

    function clearInputs() {
      bookInput.value = '';
      genreSelect.selectedIndex = 0;
    }

    function renderGenres() {
      const books = getBooks();
      const genreCounts = {};

      books.forEach(book => {
        genreCounts[book.genre] = (genreCounts[book.genre] || 0) + 1;
      });

      genreList.innerHTML = Object.keys(genreCounts).length === 0
        ? '<em>No genre data yet.</em>'
        : '<strong>📊 Genre Breakdown:</strong><br><br>';

      Object.entries(genreCounts).forEach(([genre, count]) => {
        const entry = document.createElement('div');
        entry.className = 'genre-entry';
        entry.textContent = `${genre}: ${count} book${count > 1 ? 's' : ''}`;
        genreList.appendChild(entry);
      });
    }

    renderGenres();