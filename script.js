function getData() {
  fetch("data.json")
    .then(response => {
      if (!response.ok) {
        throw new Error("Erreur lors du chargement des données");
      }
      return response.json();
    })
    .then(journal => {

      /* ================= HEADER ================= */
      document.getElementById("nom-journal").textContent = journal.mag;
      document.getElementById("phrase-accroche").textContent = journal.intro;

      /* ================= NAVIGATION ================= */
      const nav = document.getElementById("themes-nav");
      nav.innerHTML = `<button class="nav-theme-btn active" data-theme="all">Tous</button>`;

      journal.themes.forEach(theme => {
        nav.innerHTML += `
          <button class="nav-theme-btn" data-theme="${theme.nom}">
            ${theme.nom}
          </button>
        `;
      });

      /* ================= HERO / ARTICLE PRINCIPAL ================= */
      const hero = journal.feature;
      const heroContainer = document.getElementById("article-principal");

      heroContainer.innerHTML = `
        <img id="hero-image" src="${hero.imageHero}" alt="Image principale">
        <div class="hero-info">
          <p class="theme-badge">${hero.theme}</p>
          <h2 id="hero-titre">${hero.title}</h2>
          <p id="hero-description">${hero.description}</p>
          <p>${hero.content}</p>
          <p id="hero-auteur">
            Par <strong>${hero.author}</strong> • ${hero.date}
          </p>
          <button class="read-article-btn">Lire l'article</button>
        </div>
      `;

      /* ================= ARTICLES ================= */
      const articlesGrid = document.getElementById("articles-grid");
      articlesGrid.innerHTML = "";

      journal.articles.forEach(article => {
        articlesGrid.innerHTML += `
          <div class="article-card">
            <img src="${article.image}" alt="${article.title}">
            <div class="article-content">
              <p class="theme-badge">${article.theme}</p>
              <h3>${article.title}</h3>
              <p>${article.description}</p>
              <p>${article.content}</p>
              <p class="article-author">
                ${article.author} • ${article.date}
              </p>
              <button class="read-btn">Lire l'article</button>
            </div>
          </div>
        `;
      });

      /* ================= THEMES ================= */
      const themesList = document.getElementById("themes-list");
      themesList.innerHTML = "";

      journal.themes.forEach(theme => {
        themesList.innerHTML += `
          <div class="theme-item">
            <div class="theme-icon">${theme.icon}</div>
            <h3>${theme.nom}</h3>
            <p>${theme.description}</p>
          </div>
        `;
      });

      /* ================= AUTEURS ================= */
      const authorsList = document.getElementById("authors-list");
      authorsList.innerHTML = "";

      journal.contributors.forEach(author => {
        authorsList.innerHTML += `
          <div class="author-card">
            <img class="author-image" src="${author.avatar}" alt="${author.prenom}">
            <h3>${author.prenom} ${author.nom}</h3>
            <p class="author-role">${author.expertise}</p>
            <p class="author-bio">${author.bio}</p>
            <p>${author.articlesCount} articles</p>
            <p>${author.followersCount} abonnés</p>
            <div class="author-socials">
              <a href="mailto:${author.email}">${author.email}</a>
            </div>
          </div>
        `;
      });

      /* ================= CTA ================= */
      const ctaContainer = document.getElementById("call-to-action");
      ctaContainer.innerHTML = `
        <p>${journal.cta.text}</p>
        <button class="cta-button">${journal.cta.label}</button>
      `;

      ctaContainer.querySelector("button").addEventListener("click", () => {
        alert("Merci pour votre inscription !");
      });

    })
    .catch(error => console.error(error));
}

getData();
