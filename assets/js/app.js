/* ==========================================================================
   BA_Xplore (BA_Xplore69) — Interactive Gallery, Lightbox & Inquiry Logic
   ========================================================================== */

(() => {
  const galleryItems = [
    {
      id: "cairn-sunrise",
      category: "nature",
      categoryLabel: "Explore Nature",
      title: "First Light Over the Stone Cairn",
      description:
        "Alpenglow sweeping across high Himalayan granite ridges at dawn, framed beside a traveler's stacked stone cairn.",
      location: "Himalayan High Ridge, Nepal",
      year: "2022–2026",
      src: "assets/images/hero-cairn-sunrise.jpg",
      featured: true,
    },
    {
      id: "alpine-rhododendron-peaks",
      category: "nature",
      categoryLabel: "Explore Nature",
      title: "Autumn Ridge & Snow-Capped Wall",
      description:
        "Crimson and emerald high-altitude scrub rising toward dramatic glaciated Himalayan cliffs beneath a crisp cobalt sky.",
      location: "High Himalayas, Nepal",
      year: "Field Photograph",
      src: "assets/images/gallery-photo-02.jpg",
      featured: false,
    },
    {
      id: "sacred-cairn-alpenglow",
      category: "spirituality",
      categoryLabel: "Religion & Spirituality",
      title: "Sacred Cairn & Golden Peak Wall",
      description:
        "A hand-stacked trail cairn standing in quiet reverence before blazing morning alpenglow across the Himalayan massif.",
      location: "Himalayan Pass, Nepal",
      year: "Field Photograph",
      src: "assets/images/gallery-photo-01.jpg",
      featured: false,
    },
    {
      id: "heritage-valley",
      category: "heritage",
      categoryLabel: "Discover Heritage",
      title: "Pagoda Tiers of the Valley",
      description:
        "Hand-carved Newari timber latticework and multi-tiered roofs rising above ancient red-brick courtyards.",
      location: "Kathmandu Valley, Nepal",
      year: "Est. 2022",
      src: "assets/images/plate-heritage.svg",
      featured: false,
    },
    {
      id: "culture-festivals",
      category: "culture",
      categoryLabel: "Celebrate Culture",
      title: "Marigolds & Living Traditions",
      description:
        "Dhaka geometry, festive brass rhythms, and vibrant street processions celebrating centuries-old community life.",
      location: "Patan & Kathmandu, Nepal",
      year: "Archive Plate",
      src: "assets/images/plate-culture.svg",
      featured: false,
    },
    {
      id: "nature-annapurna",
      category: "nature",
      categoryLabel: "Explore Nature",
      title: "Morning Mist on Alpine Ridges",
      description:
        "Crisp mountain air lifting off emerald valleys as dawn touches Nepal's snow-crowned peaks.",
      location: "Annapurna Region, Nepal",
      year: "Archive Plate",
      src: "assets/images/plate-nature.svg",
      featured: false,
    },
    {
      id: "stories-trail",
      category: "stories",
      categoryLabel: "Capture Stories",
      title: "Voices Along the Stone Trail",
      description:
        "Unscripted human portraits, warm teahouse hospitality, and quiet moments between climbs.",
      location: "High Mountain Trails, Nepal",
      year: "Archive Plate",
      src: "assets/images/plate-stories.svg",
      featured: false,
    },
    {
      id: "spirituality-stupa",
      category: "spirituality",
      categoryLabel: "Religion & Spirituality",
      title: "Prayer Flags & Butter Lamps",
      description:
        "Five-color wind-horse prayer flags and evening butter lamps illuminating sacred Himalayan stupas.",
      location: "Boudha & Swayambhu, Kathmandu",
      year: "Archive Plate",
      src: "assets/images/plate-spirituality.svg",
      featured: false,
    },
  ];

  let activeFilter = "all";
  let filteredItems = [...galleryItems];
  let currentLightboxIndex = 0;

  const siteHeader = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const galleryGrid = document.getElementById("galleryGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const pillarCards = document.querySelectorAll(".pillar-card[data-filter-jump]");
  const localPhotoUpload = document.getElementById("localPhotoUpload");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTag = document.getElementById("lightboxTag");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxMeta = document.getElementById("lightboxMeta");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const contactForm = document.getElementById("contactForm");
  const serviceSelect = document.getElementById("serviceSelect");
  const formStatus = document.getElementById("formStatus");
  const serviceCtas = document.querySelectorAll(".service-cta[data-service]");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2800);
  }

  /* ---------- Header & Mobile Nav ---------- */
  function updateHeaderState() {
    if (!siteHeader) return;
    siteHeader.classList.toggle("scrolled", window.scrollY > 36);
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Gallery Rendering & Filtering ---------- */
  function renderGallery() {
    if (!galleryGrid) return;

    filteredItems =
      activeFilter === "all"
        ? [...galleryItems]
        : galleryItems.filter((item) => item.category === activeFilter);

    galleryGrid.innerHTML = "";

    filteredItems.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "gallery-card" + (item.featured && activeFilter === "all" ? " featured-wide" : "");
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Open ${item.title} in full view`);

      const thumb = document.createElement("div");
      thumb.className = "gallery-thumb";

      const img = document.createElement("img");
      img.src = item.src;
      img.alt = `${item.title} — ${item.location}`;
      img.loading = "lazy";

      const badge = document.createElement("span");
      badge.className = "gallery-badge";
      badge.textContent = item.categoryLabel;

      thumb.appendChild(img);
      thumb.appendChild(badge);

      const body = document.createElement("div");
      body.className = "gallery-card-body";

      const title = document.createElement("h3");
      title.textContent = item.title;

      const desc = document.createElement("p");
      desc.textContent = item.description;

      const meta = document.createElement("div");
      meta.className = "gallery-meta";

      const locSpan = document.createElement("span");
      locSpan.textContent = item.location;

      const yearSpan = document.createElement("span");
      yearSpan.textContent = item.year;

      meta.appendChild(locSpan);
      meta.appendChild(yearSpan);

      body.appendChild(title);
      body.appendChild(desc);
      body.appendChild(meta);

      card.appendChild(thumb);
      card.appendChild(body);

      card.addEventListener("click", () => openLightbox(index));
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(index);
        }
      });

      galleryGrid.appendChild(card);
    });
  }

  function setActiveFilter(filter) {
    activeFilter = filter;
    filterButtons.forEach((btn) => {
      const isMatch = btn.dataset.filter === filter;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });
    renderGallery();
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveFilter(btn.dataset.filter || "all");
    });
  });

  pillarCards.forEach((card) => {
    card.addEventListener("click", () => {
      const targetFilter = card.dataset.filterJump || "all";
      setActiveFilter(targetFilter);
      const galleryEl = document.getElementById("gallery");
      if (galleryEl) {
        galleryEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  /* ---------- Local Photo Upload Preview ---------- */
  if (localPhotoUpload) {
    localPhotoUpload.addEventListener("change", (event) => {
      const files = Array.from(event.target.files || []);
      if (!files.length) return;

      files.forEach((file) => {
        if (!file.type.startsWith("image/")) return;
        const objectUrl = URL.createObjectURL(file);
        const cleanTitle = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
        const activeLabel =
          activeFilter === "all"
            ? "Explore Nature"
            : filterButtonsArrayLabel(activeFilter);

        galleryItems.unshift({
          id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          category: activeFilter === "all" ? "nature" : activeFilter,
          categoryLabel: activeLabel,
          title: cleanTitle || "Uploaded Nepal Frame",
          description: "Local preview added in this browser session.",
          location: "Nepal · Local Preview",
          year: "2026",
          src: objectUrl,
          featured: false,
        });
      });

      renderGallery();
      showToast(`Added ${files.length} photo${files.length > 1 ? "s" : ""} to preview`);
      localPhotoUpload.value = "";
    });
  }

  function filterButtonsArrayLabel(category) {
    const match = Array.from(filterButtons).find((b) => b.dataset.filter === category);
    return match ? match.textContent.trim() : "BA_Xplore";
  }

  /* ---------- Lightbox ---------- */
  function updateLightboxView() {
    const item = filteredItems[currentLightboxIndex];
    if (!item) return;

    lightboxImg.src = item.src;
    lightboxImg.alt = `${item.title} — ${item.location}`;
    lightboxTag.textContent = item.categoryLabel;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.description;
    lightboxMeta.textContent = `${item.location} · ${item.year} · @BA_Xplore69`;
  }

  function openLightbox(index) {
    if (!lightbox || !filteredItems.length) return;
    currentLightboxIndex = index;
    updateLightboxView();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    if (!filteredItems.length) return;
    currentLightboxIndex =
      (currentLightboxIndex + delta + filteredItems.length) % filteredItems.length;
    updateLightboxView();
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => stepLightbox(1));

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") stepLightbox(-1);
    if (event.key === "ArrowRight") stepLightbox(1);
  });

  /* ---------- Services -> Pre-select Contact Dropdown ---------- */
  serviceCtas.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (serviceSelect && btn.dataset.service) {
        serviceSelect.value = btn.dataset.service;
      }
    });
  });

  /* ---------- Copy Email & Contact Form ---------- */
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("byteishu@gmail.com");
        showToast("Copied byteishu@gmail.com");
      } catch {
        showToast("Email: byteishu@gmail.com");
      }
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const service = serviceSelect ? serviceSelect.value : "BA_Xplore Inquiry";
      const message = document.getElementById("messageBody").value.trim();

      const subject = encodeURIComponent(`[BA_Xplore69] ${service} — ${name}`);
      const body = encodeURIComponent(
        `Namaste Ishu Byte,\n\nName: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}\n\nSent via BA_Xplore (BA_Xplore69)`
      );

      if (formStatus) {
        formStatus.textContent =
          "Opening your email client to send directly to byteishu@gmail.com...";
      }
      showToast("Prepared email for Ishu Byte");
      window.location.href = `mailto:byteishu@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  renderGallery();
})();
