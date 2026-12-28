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
        { id: "spell-casting", label: "Spell Casting" },
        { id: "book-of-ruin", label: "Book of Ruin & Lore of Fire" },
        { id: "book-of-sorcery", label: "Book of Sorcery (Sorcerer)" },
        { id: "book-of-disciplines", label: "Book of Disciplines (Power Points)" }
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

  // Clear any legacy dark/light theme attribute so the printable white/black style is always active
  document.documentElement.removeAttribute("data-theme");

  function renderSidebar() {
    const sidebar = document.getElementById("sidebar");
    if (!sidebar) return;

    let html = `
      <div class="sidebar-header">
        <a class="brand" href="index.html">
          FifEd
          <span>Fantasy RPG Ruleset 0.5</span>
        </a>
        <button class="theme-btn" id="printPageBtn" type="button" title="Print this chapter">
          Print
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

    const printBtn = document.getElementById("printPageBtn");
    if (printBtn) {
      printBtn.addEventListener("click", () => {
        window.print();
      });
    }

    // Automatically expand all collapsible <details> blocks when printing
    let closedDetails = [];
    window.addEventListener("beforeprint", () => {
      closedDetails = Array.from(document.querySelectorAll("details:not([open])"));
      closedDetails.forEach((el) => el.setAttribute("open", ""));
    });
    window.addEventListener("afterprint", () => {
      closedDetails.forEach((el) => el.removeAttribute("open"));
      closedDetails = [];
    });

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
