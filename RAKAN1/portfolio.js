// انتظار اكتمال بناء عناصر الصفحة في المتصفح قبل تشغيل أي كود
document.addEventListener("DOMContentLoaded", () => {
  // مفاتيح التخزين المحلي في المتصفح (localStorage)
  const THEME_KEY = "rakan_portfolio_theme";
  const MESSAGES_KEY = "rakan_portfolio_messages";

  // 1. ترحيب ديناميكي عند النقر على الشعار
  const logo = document.querySelector(".logo");
  if (logo) {
    logo.addEventListener("click", () => {
      alert("أهلاً بك في ملف راكان خالد فرج المحب — أبها، منطقة عسير");
    });
  }

  // 2. تبديل الوضع الليلي وحفظ اختيار المستخدم في localStorage
  const themeToggle = document.getElementById("theme-toggle");

  // قراءة الحالة المحفوظة مسبقاً بأمان
  function readSavedTheme() {
    try {
      return localStorage.getItem(THEME_KEY) === "dark";
    } catch (_) {
      return false;
    }
  }

  // تطبيق الوضع الليلي أو النهاري وتحديث نص الزر وحفظ الحالة
  function applyTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    if (themeToggle) {
      themeToggle.textContent = isDark ? "الوضع النهاري" : "الوضع الليلي";
      themeToggle.setAttribute("aria-pressed", String(isDark));
    }
    try {
      localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    } catch (_) {}
  }

  // تفعيل الثيم المحفوظ فور فتح الصفحة
  applyTheme(readSavedTheme());

  // الاستماع لضغط المستخدم على زر التبديل
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(!document.body.classList.contains("dark-mode"));
    });
  }

  // 3. مصفوفة بيانات المشاريع (يسهل تعديلها أو إضافة مشاريع جديدة منها)
  const projectsData = [
    {
      title: "أمراء منطقة عسير",
      description: "تطبيق ويب تفاعلي على SITE123 يوثق تاريخ حكام عسير وأقوالهم مع عناصر بصرية ثلاثية الأبعاد.",
      tag: "Web App",
      category: "web"
    },
    {
      title: "اختبار وفحص المحولات الشبكية",
      description: "مهام عملية خلال التدريب الميداني في إمارة منطقة عسير للتحقق من جاهزية الشبكة الداخلية.",
      tag: "Network Testing",
      category: "network"
    },
    {
      title: "التحكم عن بُعد وتهيئة الأجهزة",
      description: "استخدام أدوات التحكم الشبكي لتثبيت حزم Office وضبط الوصول إلى بوابة إمارة عسير الداخلية.",
      tag: "IT Operations",
      category: "network"
    }
  ];

  const projectsGrid = document.getElementById("projects-grid");
  const filterButtons = document.querySelectorAll("[data-filter]");

  // دالة تصفّي المشاريع حسب التصنيف وترسم البطاقات بأمان باستخدام textContent
  function renderProjects(filter = "all") {
    if (!projectsGrid) return;

    const filtered =
      filter === "all"
        ? projectsData
        : projectsData.filter((project) => project.category === filter);

    // تفريغ الشبكة قبل إعادة الرسم
    projectsGrid.innerHTML = "";

    filtered.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";
      card.dataset.category = project.category;

      const title = document.createElement("h3");
      title.textContent = project.title;

      const description = document.createElement("p");
      description.textContent = project.description;

      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = project.tag;

      card.append(title, description, tag);
      projectsGrid.appendChild(card);
    });
  }

  // ربط أزرار التصفية بتحديث الزر النشط وإعادة رسم المشاريع
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter || "all";
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      renderProjects(selectedFilter);
    });
  });

  // العرض الافتراضي لجميع المشاريع عند فتح الصفحة
  renderProjects("all");

  // 4. إدارة سجل الرسائل في localStorage وعرضه في الصفحة
  const messagesList = document.getElementById("messages-list");
  const clearMessagesBtn = document.getElementById("clear-messages-btn");

  // استرجاع مصفوفة الرسائل من التخزين المحلي
  function loadMessages() {
    try {
      const raw = localStorage.getItem(MESSAGES_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  // حفظ مصفوفة الرسائل بعد تحويلها إلى نص JSON
  function saveMessages(messages) {
    try {
      localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
    } catch (_) {}
  }

  // رسم قائمة الرسائل المحفوظة على الشاشة
  function renderMessages() {
    if (!messagesList) return;
    const messages = loadMessages();
    messagesList.innerHTML = "";

    if (messages.length === 0) {
      const emptyItem = document.createElement("li");
      emptyItem.className = "message-meta";
      emptyItem.textContent = "لا توجد رسائل محفوظة حالياً.";
      messagesList.appendChild(emptyItem);
      return;
    }

    messages.forEach((msg) => {
      const item = document.createElement("li");
      item.className = "message-item";

      const meta = document.createElement("div");
      meta.className = "message-meta";
      meta.textContent = `${msg.name} — ${msg.email} (${msg.date})`;

      const body = document.createElement("p");
      body.className = "message-body";
      body.textContent = msg.message;

      item.append(meta, body);
      messagesList.appendChild(item);
    });
  }

  // إضافة رسالة جديدة في بداية القائمة (unshift) ثم حفظها وعرضها
  function recordMessage(name, email, message) {
    const messages = loadMessages();
    messages.unshift({
      name,
      email,
      message,
      date: new Date().toLocaleDateString("ar-SA")
    });
    saveMessages(messages);
    renderMessages();
  }

  // تفريغ سجل الرسائل عند الضغط على زر المسح
  if (clearMessagesBtn) {
    clearMessagesBtn.addEventListener("click", () => {
      saveMessages([]);
      renderMessages();
    });
  }

  // عرض الرسائل المحفوظة مسبقاً فور تحميل الصفحة
  renderMessages();

  // 5. التحقق من صحة مدخلات نموذج التواصل وربطها بـ recordMessage
  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("sender-name");
  const emailInput = document.getElementById("sender-email");
  const messageInput = document.getElementById("sender-message");
  const formStatus = document.getElementById("form-status");

  if (contactForm && nameInput && emailInput && messageInput && formStatus) {
    // إزالة الإطار الأحمر بمجرد أن يبدأ المستخدم بتصحيح الحقل
    [nameInput, emailInput, messageInput].forEach((field) => {
      field.addEventListener("input", () => {
        field.classList.remove("invalid");
      });
    });

    contactForm.addEventListener("submit", (event) => {
      // منع إعادة تحميل الصفحة عند الإرسال
      event.preventDefault();

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();
      // تعبير نمطي للتحقق من صيغة البريد الإلكتروني
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      formStatus.className = "";

      // التحقق من الاسم
      if (name.length < 2) {
        nameInput.classList.add("invalid");
        formStatus.textContent = "يرجى إدخال اسم صحيح (حرفان على الأقل).";
        formStatus.classList.add("error");
        nameInput.focus();
        return;
      }

      // التحقق من البريد الإلكتروني
      if (!emailPattern.test(email)) {
        emailInput.classList.add("invalid");
        formStatus.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
        formStatus.classList.add("error");
        emailInput.focus();
        return;
      }

      // التحقق من طول الرسالة
      if (message.length < 10) {
        messageInput.classList.add("invalid");
        formStatus.textContent = "يرجى كتابة رسالة لا تقل عن 10 أحرف.";
        formStatus.classList.add("error");
        messageInput.focus();
        return;
      }

      // حفظ الرسالة وعرض رسالة النجاح وتفريغ الحقول
      recordMessage(name, email, message);
      formStatus.textContent = `شكراً يا ${name}، تم استلام رسالتك وحفظها بنجاح.`;
      formStatus.classList.add("success");
      contactForm.reset();
    });
  }

  // 6. إظهار زر العودة للأعلى عند النزول أكثر من 200 بكسل
  const scrollTopBtn = document.getElementById("scroll-top-btn");
  if (scrollTopBtn) {
    const syncScrollTop = () => {
      scrollTopBtn.hidden = window.scrollY < 200;
    };

    window.addEventListener("scroll", syncScrollTop, { passive: true });
    syncScrollTop();

    // تمرير ناعم إلى بداية الصفحة عند النقر
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 7. تتبع التمرير لإبراز الرابط النشط في شريط التنقل
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function updateActiveNavLink() {
    const scrollMarker = window.scrollY + 140;
    let currentId = sections[0]?.id || "";

    sections.forEach((section) => {
      if (section.offsetTop <= scrollMarker) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active-link", isMatch);
    });
  }

  if (navLinks.length && sections.length) {
    window.addEventListener("scroll", updateActiveNavLink, { passive: true });
    updateActiveNavLink();
  }
});