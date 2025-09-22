const tutorials = [
    "💡 Kasuta Auto Layouti, et elemendid liiguksid koos — sobib suurepäraselt responsiivseks disainiks.",
    "🎨 Proovi 'Color Styles' funktsiooni, et hoida värvipalett ühtlasena kogu projektis.",
    "🧩 Loo komponent nupust ja kasuta seda mitmes vaates — muudatused levivad automaatselt.",
    "📐 Kasuta 'Constraints' funktsiooni, et elemendid säilitaksid asendi erinevates ekraanisuurustes.",
    "🔗 Lisa prototüübis linke ja üleminekuid, et testida kasutajate liikumist ekraanide vahel.",
    "🎭 Kasuta 'Variants' funktsiooni, et hallata nupu erinevaid olekuid (hover, disabled jne).",
    "📤 Eksporti SVG kujundus, et kasutada seda otse veebilehel ilma kvaliteedi kadumiseta.",
    "👥 Kutsu tiimiliikmeid ja kasuta kommentaare otse kujunduses — koostöö reaalajas!",
    "🕺 Kasuta 'Smart Animate' prototüüpides, et luua sujuvaid üleminekuid.",
    "📁 Korralda failid kaustades ja nimega 'Homepage', 'Login', 'Settings' — hoia töövoog puhas.",
    "🎶 Lisa oma disainile retrohõngu, kasutades 'Pacifico' fonti pealkirjadeks ja 'Cabin' fonti tekstiks.",
    "✨ Loo 'neon-glow' efekt, lisades heledale tekstile värvilise varju (drop shadow)."
  ];


  function showRandomTutorial() {
    const randomIndex = Math.floor(Math.random() * tutorials.length);
    document.getElementById("tutorial-text").textContent = tutorials[randomIndex];
  }

  // Lisa nupule kuulaja, mis kuvab uue vihje ilma lehte värskendamata
  window.addEventListener("DOMContentLoaded", function() {
    showRandomTutorial();
    const btn = document.getElementById("refresh-tutorial-btn");
    if (btn) {
      btn.addEventListener("click", showRandomTutorial);
    }
  });



  // "Tagasi üles" nupu loogika
  const backToTopButton = document.getElementById("back-to-top-btn");

  window.onscroll = function() {
    scrollFunction();
  };

  function scrollFunction() {
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
      backToTopButton.style.display = "block";
    } else {
      backToTopButton.style.display = "none";
    }
  }

  // Tagasi üles nupu klick
  backToTopButton.addEventListener('click', function(e) {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Sujuv scroolimine ankurlingidele
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === "#") {
        // Ära tee midagi, kui href on lihtsalt '#'
        return;
      }
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });