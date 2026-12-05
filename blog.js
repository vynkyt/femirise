(() => {
  const grid = document.getElementById("post-grid");
  const empty = document.getElementById("blog-empty");
  const search = document.getElementById("blog-search");
  const tagWrap = document.getElementById("blog-tags");
  const listView = document.getElementById("blog-list-view");
  const listSection = document.getElementById("blog-list-section");
  const postView = document.getElementById("blog-post-view");
  const postTitle = document.getElementById("post-title");
  const postMeta = document.getElementById("post-meta");
  const postTags = document.getElementById("post-tags");
  const postBody = document.getElementById("post-body");

  if (!grid) return;

  let posts = [];
  const state = { tag: "All", query: "" };

  const esc = (value) => String(value == null ? "" : value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

  const formatDate = (value) => {
    if (!value) return "";
    const date = new Date(value + (String(value).length === 10 ? "T12:00:00" : ""));
    if (Number.isNaN(date.getTime())) return String(value);
    return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  };

  const card = (post) => {
    const tags = (post.tags || []).map((tag) => `<span>${esc(tag)}</span>`).join("<span>·</span>");
    return `<a class="post-card" href="blog.html?post=${encodeURIComponent(post.slug)}">
      <div class="post-meta">${tags}${post.read ? `<span>·</span><span>${esc(post.read)}</span>` : ""}</div>
      <h2>${esc(post.title)}</h2>
      <p>${esc(post.excerpt || "")}</p>
      <span class="card-link">Read the note <svg class="ic" aria-hidden="true"><use href="#i-arrow-right"/></svg></span>
    </a>`;
  };

  const renderTags = () => {
    if (!tagWrap) return;
    const tags = ["All", ...Array.from(new Set(posts.flatMap((post) => post.tags || [])))];
    tagWrap.innerHTML = tags.map((tag) => `<button class="tag-chip${state.tag === tag ? " active" : ""}" type="button" data-tag="${esc(tag)}">${esc(tag)}</button>`).join("");
  };

  const render = () => {
    if (!grid) return;
    const query = state.query.trim().toLowerCase();
    const filtered = posts.filter((post) => {
      const matchesTag = state.tag === "All" || (post.tags || []).includes(state.tag);
      const haystack = [post.title, post.excerpt, post.author, ...(post.tags || [])].join(" ").toLowerCase();
      return matchesTag && (!query || haystack.includes(query));
    });
    grid.innerHTML = filtered.map(card).join("");
    if (empty) empty.hidden = filtered.length > 0;
  };

  const showPost = async (post) => {
    if (!listView || !listSection || !postView) return;
    listView.hidden = true;
    listSection.hidden = true;
    postView.hidden = false;
    document.title = post.title + " — FemiRISE";
    if (postTitle) postTitle.textContent = post.title;
    if (postMeta) {
      postMeta.innerHTML = `<span>${esc(post.author || "FemiRISE")}</span><span>·</span><time datetime="${esc(post.date || "")}">${esc(formatDate(post.date))}</time>${post.read ? `<span>·</span><span>${esc(post.read)}</span>` : ""}`;
    }
    if (postTags) {
      postTags.innerHTML = (post.tags || []).map((tag) => `<span class="pill pink">${esc(tag)}</span>`).join(" ");
    }
    if (!postBody) return;
    try {
      const response = await fetch("posts/" + encodeURIComponent(post.file), { cache: "no-store" });
      if (!response.ok) throw new Error("Post not found");
      const markdown = await response.text();
      const parsed = window.marked && typeof window.marked.parse === "function"
        ? window.marked.parse(markdown, { gfm: true, breaks: true })
        : "<pre>" + esc(markdown) + "</pre>";
      postBody.innerHTML = parsed;
    } catch (error) {
      postBody.innerHTML = `<div class="callout warn"><p>We could not load this note. Please go back to <a href="blog.html">all notes</a> and try again.</p></div>`;
    }
  };

  const showError = (message) => {
    if (!listView || !listSection || !postView) return;
    listView.hidden = true;
    listSection.hidden = true;
    postView.hidden = false;
    document.title = "Note not found — FemiRISE";
    if (postTitle) postTitle.textContent = "Note not found";
    if (postMeta) postMeta.innerHTML = "";
    if (postTags) postTags.innerHTML = "";
    if (postBody) postBody.innerHTML = `<div class="callout warn"><p>${esc(message)}</p></div><p><a class="btn" href="blog.html"><svg class="ic" aria-hidden="true"><use href="#i-arrow-left"/></svg> Back to all notes</a></p>`;
  };

  const route = () => {
    const slug = new URLSearchParams(window.location.search).get("post");
    if (!slug) return;
    const post = posts.find((item) => item.slug === slug);
    if (!post) {
      showError("That note does not exist, or it may have moved. Try the blog index.");
      return;
    }
    showPost(post);
  };

  if (search) {
    search.addEventListener("input", () => {
      state.query = search.value;
      render();
    });
  }

  if (tagWrap) {
    tagWrap.addEventListener("click", (event) => {
      const button = event.target.closest("[data-tag]");
      if (!button) return;
      state.tag = button.dataset.tag;
      renderTags();
      render();
    });
  }

  const load = async () => {
    try {
      const response = await fetch("blog.json", { cache: "no-store" });
      if (!response.ok) throw new Error("Could not load posts");
      posts = await response.json();
      renderTags();
      render();
      route();
    } catch (error) {
      if (empty) {
        empty.hidden = false;
        empty.textContent = "We could not load the blog just now. Please try again in a moment.";
      }
    }
  };

  load();
})();
