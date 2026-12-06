const list = document.querySelector("#repository-list");
const status = document.querySelector("#status");
const count = document.querySelector("#repository-count");

function renderRepositories(repositories) {
  list.replaceChildren();
  count.textContent = `${repositories.length} ${repositories.length === 1 ? "repository" : "repositories"}`;

  for (const [index, repository] of repositories.entries()) {
    const item = document.createElement("li");
    item.className = "repository";
    item.style.animationDelay = `${index * 70}ms`;

    const heading = document.createElement("h3");
    heading.className = "repository-title";

    const link = document.createElement("a");
    link.href = repository.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `${repository.owner}/${repository.name}`;
    heading.append(link);

    const description = document.createElement("p");
    description.className = "repository-description";
    description.textContent = repository.description || "No description provided.";

    const meta = document.createElement("div");
    meta.className = "repository-meta";

    if (repository.language) {
      const language = document.createElement("span");
      language.textContent = repository.language;
      meta.append(language);
    }

    if (repository.starred_at) {
      const starredAt = document.createElement("span");
      const date = new Date(`${repository.starred_at}T00:00:00`);
      starredAt.textContent = `Starred ${date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })}`;
      meta.append(starredAt);
    }

    item.append(heading, description, meta);
    list.append(item);
  }

  status.hidden = repositories.length > 0;
  if (repositories.length === 0) {
    status.textContent = "No starred repositories yet.";
  }
}

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new TypeError("Repository data must be an array.");
    }

    renderRepositories(repositories);
  } catch (error) {
    status.textContent = "Could not load repositories. Please try again later.";
    count.textContent = "";
    console.error("Failed to load events.json:", error);
  }
}

loadRepositories();