(() => {
  const GRID = document.getElementById("blogList");
  const TAGS = document.getElementById("blogTags");
  const COUNT = document.getElementById("blogCount");
  const EMPTY = document.getElementById("blogEmpty");
  const SEARCH = document.getElementById("blogSearch");
  const LIST = document.getElementById("blogListView");
  const POST = document.getElementById("blogPost");
  const POST_VIEW = document.getElementById("blogPostView");
  if (!GRID || !LIST || !POST || !POST_VIEW) return;

  const isBlogPage = Boolean(document.getElementById("blogListView"));
  const linkPrefix = isBlogPage ? "" : "blog.html";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const state = { posts: [], query: "", activeTag: "everything", token: 0 };
  const esc = (value) => String(value || "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const norm = (value) => String(value || "").toLowerCase().trim();
  const prettyDate = (value) => {
    const date = new Date(String(value || "") + "T12:00:00");
    return Number.isNaN(date.getTime()) ? String(value || "") : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  };

  const thumb = (post, extraClass = "blog-thumb") => {
    const figure = document.createElement("div");
    figure.className = extraClass + (post.image ? "" : " no-img");
    figure.innerHTML = '<svg class="ic thumb-ph" aria-hidden="true"><use href="#i-book"/></svg>';
    if (post.image) {
      const image = document.createElement("img");
      image.src = post.image;
      image.alt = post.imageAlt || "";
      image.loading = "lazy";
      image.decoding = "async";
      image.onerror = () => figure.classList.add("no-img");
      figure.appendChild(image);
    }
    return figure;
  };

  const card = (post) => {
    const link = document.createElement("a");
    link.className = "blog-card";
    link.href = linkPrefix + "#" + encodeURIComponent(post.slug);
    link.appendChild(thumb(post));
    const body = document.createElement("div");
    body.className = "blog-card-body";
    body.innerHTML =
      '<span class="blog-date">' + esc(prettyDate(post.date)) + "</span>" +
      "<h3>" + esc(post.title) + "</h3>" +
      "<p>" + esc(post.excerpt || "") + "</p>" +
      '<span class="tags">' + (post.tags || []).map((tag) => "<span>" + esc(tag) + "</span>").join("") + "</span>";
    link.appendChild(body);
    return link;
  };

  const tagPill = (label, tag, n) => {
    const button = document.createElement("button");
    button.className = "chip" + (state.activeTag === tag ? " active" : "");
    button.type = "button";
    button.dataset.tag = tag;
    button.textContent = label;
    const count = document.createElement("span");
    count.textContent = n;
    button.appendChild(count);
    return button;
  };

  const renderTags = () => {
    if (!TAGS) return;
    const counts = {};
    state.posts.forEach((post) => (post.tags || []).forEach((tag) => {
      counts[tag] = (counts[tag] || 0) + 1;
    }));
    const tags = ["everything", ...Object.keys(counts).sort((a, b) => a.localeCompare(b))];
    TAGS.innerHTML = "";
    tags.forEach((tag) => TAGS.appendChild(tagPill(tag, tag, tag === "everything" ? state.posts.length : counts[tag])));
  };

  const render = () => {
    const query = norm(state.query);
    const filtered = state.posts.filter((post) => {
      const matchesTag = state.activeTag === "everything" || (post.tags || []).includes(state.activeTag);
      const matchesQuery = !query || norm([post.title, post.excerpt, (post.tags || []).join(" ")].join(" ")).includes(query);
      return matchesTag && matchesQuery;
    });
    GRID.innerHTML = "";
    filtered.forEach((post) => GRID.appendChild(card(post)));
    if (COUNT) {
      const tagCopy = state.activeTag === "everything" ? "" : " tagged " + state.activeTag;
      COUNT.textContent = filtered.length + (filtered.length === 1 ? " post" : " posts") + tagCopy;
    }
    if (EMPTY) EMPTY.hidden = filtered.length > 0;
  };

  const buildToc = (article, body) => {
    const heads = Array.from(body.querySelectorAll("h2, h3"));
    if (!heads.length) return null;
    heads.forEach((heading, index) => {
      heading.id = heading.id || "section-" + index;
    });
    const layer = document.createElement("aside");
    layer.className = "post-toc";
    const sticky = document.createElement("div");
    sticky.className = "toc-sticky";
    sticky.innerHTML = '<p class="toc-title">on this page</p><ul class="toc-list"></ul>';
    const mobile = document.createElement("details");
    mobile.className = "toc-mobile";
    mobile.innerHTML = '<summary>contents</summary><ul class="toc-list"></ul>';
    const stickyList = sticky.querySelector(".toc-list");
    const mobileList = mobile.querySelector(".toc-list");
    heads.forEach((heading) => {
      const li = document.createElement("li");
      if (heading.tagName === "H3") li.className = "toc-sub";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "toc-link";
      button.dataset.id = heading.id;
      button.textContent = heading.textContent;
      li.appendChild(button);
      stickyList.appendChild(li);
      mobileList.appendChild(li.cloneNode(true));
    });
    layer.appendChild(sticky);
    return { layer, mobile };
  };

  const updateToc = () => {
    const currentPost = POST.querySelector(".post");
    if (!currentPost) return;
    const headings = Array.from(currentPost.querySelectorAll(".post-body h2, .post-body h3"));
    if (!headings.length) return;
    let current = headings[0].id;
    headings.forEach((heading) => {
      if (heading.getBoundingClientRect().top - 110 <= 0) current = heading.id;
    });
    currentPost.querySelectorAll(".toc-link").forEach((link) => {
      const isCurrent = link.dataset.id === current;
      link.classList.toggle("active", isCurrent);
      isCurrent ? link.setAttribute("aria-current", "true") : link.removeAttribute("aria-current");
    });
  };

  const showList = () => {
    POST_VIEW.hidden = true;
    LIST.hidden = false;
    POST.innerHTML = "";
    document.title = "the blog · FemiRISE";
  };

  const showPost = async (post) => {
    const token = ++state.token;
    LIST.hidden = true;
    POST_VIEW.hidden = false;
    POST.innerHTML = "";
    document.title = post.title + " · FemiRISE";
    const article = document.createElement("article");
    article.className = "card post";
    const back = document.createElement("a");
    back.className = "post-back";
    back.href = linkPrefix || "blog.html";
    back.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#i-arrow-left"/></svg> all posts';
    article.appendChild(back);
    article.appendChild(thumb(post, "post-cover"));
    const meta = document.createElement("p");
    meta.className = "eyebrow post-meta";
    meta.textContent = prettyDate(post.date);
    article.appendChild(meta);
    const title = document.createElement("h1");
    title.textContent = post.title;
    article.appendChild(title);
    const body = document.createElement("div");
    body.className = "post-body";
    body.innerHTML = '<p class="blog-empty">loading post...</p>';
    article.appendChild(body);
    POST.appendChild(article);
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    try {
      const response = await fetch("posts/" + encodeURIComponent(post.file), { cache: "no-store" });
      if (!response.ok) throw new Error("Post not found");
      const markdown = await response.text();
      if (token !== state.token) return;
      body.innerHTML = window.marked ? window.marked.parse(markdown) : '<pre class="post-plain">' + esc(markdown) + "</pre>";
      body.querySelectorAll("a").forEach((link) => {
        if (link.hostname && link.hostname !== location.hostname) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
      });
      const toc = buildToc(article, body);
      if (toc) {
        const layout = document.createElement("div");
        layout.className = "post-layout";
        article.replaceWith(layout);
        layout.appendChild(article);
        layout.appendChild(toc.layer);
        article.insertBefore(toc.mobile, article.firstChild.nextSibling);
      }
      updateToc();
    } catch (error) {
      if (token !== state.token) return;
      body.innerHTML = '<p class="blog-empty">couldn\u2019t load this post. head back to the blog and try again.</p>';
    }
  };

  const showError = (message) => {
    LIST.hidden = true;
    POST_VIEW.hidden = false;
    document.title = "post not found · FemiRISE";
    POST.innerHTML = '<div class="card post"><a class="post-back" href="blog.html"><svg class="ic" aria-hidden="true"><use href="#i-arrow-left"/></svg> all posts</a><h1>post not found</h1><p>' + esc(message) + "</p></div>";
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const route = () => {
    const slug = decodeURIComponent(location.hash.slice(1));
    if (!slug) return showList();
    const post = state.posts.find((item) => item.slug === slug);
    post ? showPost(post) : showError("that post doesn\u2019t exist, or it may have moved. try the blog index.");
  };

  const loadConfig = async () => {
    try {
      const response = await fetch("blog.json", { cache: "no-store" });
      if (!response.ok) throw new Error("Could not load posts");
      const data = await response.json();
      state.posts = Array.isArray(data) ? data : (data.posts || []);
      state.posts.sort((a, b) => new Date(b.date) - new Date(a.date));
      renderTags();
      render();
      route();
    } catch (error) {
      if (COUNT) COUNT.textContent = "couldn\u2019t load posts.";
      if (EMPTY) {
        EMPTY.hidden = false;
        EMPTY.textContent = "couldn\u2019t load posts. make sure blog.json exists and the site is served over http.";
      }
    }
  };

  if (SEARCH) {
    SEARCH.addEventListener("input", () => {
      state.query = SEARCH.value;
      render();
    });
  }

  if (TAGS) {
    TAGS.addEventListener("click", (event) => {
      const button = event.target.closest("[data-tag]");
      if (!button) return;
      state.activeTag = button.dataset.tag;
      renderTags();
      render();
    });
  }

  POST.addEventListener("click", (event) => {
    const link = event.target.closest(".toc-link");
    if (!link) return;
    const target = POST.querySelector("#" + CSS.escape(link.dataset.id));
    if (!target) return;
    target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  });

  window.addEventListener("hashchange", route);
  window.addEventListener("scroll", updateToc, { passive: true });
  window.addEventListener("load", updateToc);
  loadConfig();
})();
