const pages = [
  { title: "NBS Nordic", url: "nbs-nordic.html", tags: "nbs revit sigma klassifikation anvisning" },
  { title: "Revit 3. semester", url: "revit-3-semester.html", tags: "revit 3 semester basis views levels grids video" },
  { title: "Revit 4. semester", url: "revit-4-semester.html", tags: "revit 4 semester schedules maengder nbs" },
  { title: "Revit 5. semester", url: "revit-5-semester.html", tags: "revit 5 semester aflevering koordinering templates" },
  { title: "Sigma", url: "sigma.html", tags: "sigma kalkulation maengder oekonomi" },
  { title: "LCAbyg", url: "lcabyg.html", tags: "lcabyg lca miljo materialer" },
  { title: "LCCbyg", url: "lccbyg.html", tags: "lccbyg lcc totaloekonomi drift" },
  { title: "Energiberegning", url: "energi-beregning.html", tags: "energi beregning energiramme input" },
  { title: "Statiske beregninger", url: "statiske-beregninger.html", tags: "statik statiske beregninger konstruktion" },
  { title: "Templates", url: "templates.html", tags: "download templates skabeloner pdf revit excel" }
];

const search = document.querySelector("#search");
const results = document.querySelector("#results");

if (search && results) {
  search.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    results.innerHTML = "";

    if (!query) {
      return;
    }

    const matches = pages.filter((page) => {
      return `${page.title} ${page.tags}`.toLowerCase().includes(query);
    }).slice(0, 6);

    if (!matches.length) {
      results.innerHTML = "<p>Ingen resultater endnu. Pr&oslash;v et andet ord.</p>";
      return;
    }

    for (const page of matches) {
      const link = document.createElement("a");
      link.href = page.url;
      link.textContent = page.title;
      results.appendChild(link);
    }
  });
}
