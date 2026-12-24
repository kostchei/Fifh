(function () {
  const NAV = [
    {
      file: "index.html",
      title: "Home & Core Rules",
      subs: [
        { id: "chapters", label: "Rulebook Chapters" },
        { id: "core-resolution", label: "Core Resolution & Action Economy" },
        { id: "proficiency-tiers", label: "Unified Proficiency & Skills" }
      ]
    },
    {
      file: "character-creation.html",
      title: "1. Character Creation",
      subs: [
        { id: "character-abilities", label: "Character Abilities" },
        { id: "character-races", label: "Character Races" },
        { id: "character-classes", label: "Character Classes" },
        { id: "alignment", label: "Alignment" },
        { id: "character-hitpoints", label: "Character Hit Points" },
        { id: "establishing-the-characters", label: "Establishing the Characters" },
        { id: "character-languages", label: "Character Languages" },
        { id: "money", label: "Money" },
        { id: "age-height-weight", label: "Age, Height, and Weight" },
        { id: "equipping-the-characters", label: "Equipping the Characters" }
      ]
    },
    {
      file: "equipment.html",
      title: "2. Equipment",
      subs: [
        { id: "armor", label: "Armor" },
        { id: "weapons", label: "Weapons" },
        { id: "magic-items", label: "Magic Items & Identification" }
      ]
    },
    {
      file: "magic.html",
      title: "3. Magic & Spellcasting",
      subs: [
        { id: "character-spells", label: "Character Spells" },
        { id: "spell-tables", label: "Spell Tables" },
        { id: "spell-explanations", label: "Spell Explanations" },
        { id: "spell-casting", label: "Spell Casting" }
      ]
    },
    {
      file: "adventure.html",
      title: "4. The Adventure & Exploration",
      subs: [
        { id: "the-adventure", label: "The Adventure" },
        { id: "encumbrance", label: "Encumbrance" },
        { id: "movement", label: "Movement" },
        { id: "light", label: "Light" },
        { id: "infravision", label: "Infravision" },
        { id: "ultravision", label: "Ultravision" },
        { id: "silent-movement", label: "Silent Movement" },
        { id: "invisible-movement", label: "Invisible Movement" },
        { id: "surprise", label: "Surprise" },
        { id: "traps-tricks-and-encounters", label: "Traps, Tricks, and Encounters" },
        { id: "mapping", label: "Mapping" }
      ]
    },
    {
      file: "combat.html",
      title: "5. Combat, Health & Hazards",
      subs: [
        { id: "initiative", label: "Initiative" },
        { id: "combat", label: "Combat" },
        { id: "combat-procedures", label: "Combat Procedures" },
        { id: "damage", label: "Damage" },
        { id: "healing", label: "Healing" },
        { id: "poison", label: "Poison" }
      ]
    },
    {
      file: "social-advancement.html",
      title: "6. Social, Retainers & Advancement",
      subs: [
        { id: "communication", label: "Communication" },
        { id: "negotiation", label: "Negotiation" },
        { id: "obedience", label: "Obedience" },
        { id: "morale", label: "Morale" },
        { id: "organization", label: "Organization" },
        { id: "experience", label: "Experience" }
      ]
    }
  ];

  const currentFile =
    window.location.pathname.split("/").pop() || "index.html";

  // Restore saved theme
  const savedTheme = localStorage.getItem("fifed-theme");
  if (savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  }

  function renderSidebar() {
    const sidebar = document.getElementById("sidebar");
    if (!sidebar) return;

    const isLight =
      document.documentElement.getAttribute("data-theme") === "light";

    let html = `
      <div class="sidebar-header">
        <a class="brand" href="index.html">
          FifEd
          <span>Fantasy RPG Ruleset 0.5</span>
        </a>
        <button class="theme-btn" id="themeToggle" type="button" title="Toggle light/dark theme">
          ${isLight ? "Dark" : "Light"}
        </button>
      </div>
      <nav aria-label="Rulebook navigation">
    `;

    for (const ch of NAV) {
      const isCurrent = ch.file === currentFile;
      html += `
        <div class="nav-chapter">
          <a class="nav-chapter-link ${isCurrent ? "active" : ""}" href="${ch.file}">
            ${ch.title}
          </a>
      `;
      if (isCurrent && ch.subs && ch.subs.length) {
        html += `<ul class="nav-sublist">`;
        for (const sub of ch.subs) {
          html += `<li><a href="#${sub.id}">${sub.label}</a></li>`;
        }
        html += `</ul>`;
      }
      html += `</div>`;
    }

    html += `</nav>`;
    sidebar.innerHTML = html;

    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const light =
          document.documentElement.getAttribute("data-theme") === "light";
        if (light) {
          document.documentElement.removeAttribute("data-theme");
          localStorage.setItem("fifed-theme", "dark");
          themeBtn.textContent = "Light";
        } else {
          document.documentElement.setAttribute("data-theme", "light");
          localStorage.setItem("fifed-theme", "light");
          themeBtn.textContent = "Dark";
        }
      });
    }

    // Mobile drawer toggle
    const menuBtn = document.getElementById("menuToggle");
    if (menuBtn) {
      menuBtn.addEventListener("click", () => {
        sidebar.classList.toggle("open");
      });
    }

    // Close mobile drawer when clicking a link
    sidebar.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        sidebar.classList.remove("open");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", renderSidebar);
})();
