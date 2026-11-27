
// =====================================
// PERIODIC TABLE - 118 ELEMENTS
// =====================================

const rawElements = `
1|H|Hydrogen|1.008|Nonmetal|1|1
2|He|Helium|4.0026|Noble gas|1|18
3|Li|Lithium|6.94|Alkali metal|2|1
4|Be|Beryllium|9.0122|Alkaline earth metal|2|2
5|B|Boron|10.81|Metalloid|2|13
6|C|Carbon|12.011|Nonmetal|2|14
7|N|Nitrogen|14.007|Nonmetal|2|15
8|O|Oxygen|15.999|Nonmetal|2|16
9|F|Fluorine|18.998|Halogen|2|17
10|Ne|Neon|20.180|Noble gas|2|18
11|Na|Sodium|22.990|Alkali metal|3|1
12|Mg|Magnesium|24.305|Alkaline earth metal|3|2
13|Al|Aluminium|26.982|Post-transition metal|3|13
14|Si|Silicon|28.085|Metalloid|3|14
15|P|Phosphorus|30.974|Nonmetal|3|15
16|S|Sulfur|32.06|Nonmetal|3|16
17|Cl|Chlorine|35.45|Halogen|3|17
18|Ar|Argon|39.948|Noble gas|3|18
19|K|Potassium|39.098|Alkali metal|4|1
20|Ca|Calcium|40.078|Alkaline earth metal|4|2
21|Sc|Scandium|44.956|Transition metal|4|3
22|Ti|Titanium|47.867|Transition metal|4|4
23|V|Vanadium|50.942|Transition metal|4|5
24|Cr|Chromium|51.996|Transition metal|4|6
25|Mn|Manganese|54.938|Transition metal|4|7
26|Fe|Iron|55.845|Transition metal|4|8
27|Co|Cobalt|58.933|Transition metal|4|9
28|Ni|Nickel|58.693|Transition metal|4|10
29|Cu|Copper|63.546|Transition metal|4|11
30|Zn|Zinc|65.38|Transition metal|4|12
31|Ga|Gallium|69.723|Post-transition metal|4|13
32|Ge|Germanium|72.630|Metalloid|4|14
33|As|Arsenic|74.922|Metalloid|4|15
34|Se|Selenium|78.971|Nonmetal|4|16
35|Br|Bromine|79.904|Halogen|4|17
36|Kr|Krypton|83.798|Noble gas|4|18
37|Rb|Rubidium|85.468|Alkali metal|5|1
38|Sr|Strontium|87.62|Alkaline earth metal|5|2
39|Y|Yttrium|88.906|Transition metal|5|3
40|Zr|Zirconium|91.224|Transition metal|5|4
41|Nb|Niobium|92.906|Transition metal|5|5
42|Mo|Molybdenum|95.95|Transition metal|5|6
43|Tc|Technetium|98|Transition metal|5|7
44|Ru|Ruthenium|101.07|Transition metal|5|8
45|Rh|Rhodium|102.91|Transition metal|5|9
46|Pd|Palladium|106.42|Transition metal|5|10
47|Ag|Silver|107.87|Transition metal|5|11
48|Cd|Cadmium|112.41|Transition metal|5|12
49|In|Indium|114.82|Post-transition metal|5|13
50|Sn|Tin|118.71|Post-transition metal|5|14
51|Sb|Antimony|121.76|Metalloid|5|15
52|Te|Tellurium|127.60|Metalloid|5|16
53|I|Iodine|126.90|Halogen|5|17
54|Xe|Xenon|131.29|Noble gas|5|18
55|Cs|Caesium|132.91|Alkali metal|6|1
56|Ba|Barium|137.33|Alkaline earth metal|6|2
57|La|Lanthanum|138.91|Lanthanide|6|3
58|Ce|Cerium|140.12|Lanthanide|8|4
59|Pr|Praseodymium|140.91|Lanthanide|8|5
60|Nd|Neodymium|144.24|Lanthanide|8|6
61|Pm|Promethium|145|Lanthanide|8|7
62|Sm|Samarium|150.36|Lanthanide|8|8
63|Eu|Europium|151.96|Lanthanide|8|9
64|Gd|Gadolinium|157.25|Lanthanide|8|10
65|Tb|Terbium|158.93|Lanthanide|8|11
66|Dy|Dysprosium|162.50|Lanthanide|8|12
67|Ho|Holmium|164.93|Lanthanide|8|13
68|Er|Erbium|167.26|Lanthanide|8|14
69|Tm|Thulium|168.93|Lanthanide|8|15
70|Yb|Ytterbium|173.05|Lanthanide|8|16
71|Lu|Lutetium|174.97|Lanthanide|8|17
72|Hf|Hafnium|178.49|Transition metal|6|4
73|Ta|Tantalum|180.95|Transition metal|6|5
74|W|Tungsten|183.84|Transition metal|6|6
75|Re|Rhenium|186.21|Transition metal|6|7
76|Os|Osmium|190.23|Transition metal|6|8
77|Ir|Iridium|192.22|Transition metal|6|9
78|Pt|Platinum|195.08|Transition metal|6|10
79|Au|Gold|196.97|Transition metal|6|11
80|Hg|Mercury|200.59|Transition metal|6|12
81|Tl|Thallium|204.38|Post-transition metal|6|13
82|Pb|Lead|207.2|Post-transition metal|6|14
83|Bi|Bismuth|208.98|Post-transition metal|6|15
84|Po|Polonium|209|Post-transition metal|6|16
85|At|Astatine|210|Halogen|6|17
86|Rn|Radon|222|Noble gas|6|18
87|Fr|Francium|223|Alkali metal|7|1
88|Ra|Radium|226|Alkaline earth metal|7|2
89|Ac|Actinium|227|Actinide|7|3
90|Th|Thorium|232.04|Actinide|9|4
91|Pa|Protactinium|231.04|Actinide|9|5
92|U|Uranium|238.03|Actinide|9|6
93|Np|Neptunium|237|Actinide|9|7
94|Pu|Plutonium|244|Actinide|9|8
95|Am|Americium|243|Actinide|9|9
96|Cm|Curium|247|Actinide|9|10
97|Bk|Berkelium|247|Actinide|9|11
98|Cf|Californium|251|Actinide|9|12
99|Es|Einsteinium|252|Actinide|9|13
100|Fm|Fermium|257|Actinide|9|14
101|Md|Mendelevium|258|Actinide|9|15
102|No|Nobelium|259|Actinide|9|16
103|Lr|Lawrencium|266|Actinide|9|17
104|Rf|Rutherfordium|267|Transition metal|7|4
105|Db|Dubnium|268|Transition metal|7|5
106|Sg|Seaborgium|269|Transition metal|7|6
107|Bh|Bohrium|270|Transition metal|7|7
108|Hs|Hassium|277|Transition metal|7|8
109|Mt|Meitnerium|278|Transition metal|7|9
110|Ds|Darmstadtium|281|Transition metal|7|10
111|Rg|Roentgenium|282|Transition metal|7|11
112|Cn|Copernicium|285|Transition metal|7|12
113|Nh|Nihonium|286|Post-transition metal|7|13
114|Fl|Flerovium|289|Post-transition metal|7|14
115|Mc|Moscovium|290|Post-transition metal|7|15
116|Lv|Livermorium|293|Post-transition metal|7|16
117|Ts|Tennessine|294|Halogen|7|17
118|Og|Oganesson|294|Noble gas|7|18
`;

const elements = rawElements.trim().split("\n").map(line => {
    const [number, symbol, name, mass, category, period, group] = line.split("|");

    return {
        number: Number(number),
        symbol,
        name,
        mass,
        category,
        period: Number(period),
        group: Number(group)
    };
});

// Electron configuration using the Aufbau filling order.
// This is a simplified model; some elements have exceptions.

const orbitals = [
    [1, "s", 2],
    [2, "s", 2],
    [2, "p", 6],
    [3, "s", 2],
    [3, "p", 6],
    [4, "s", 2],
    [3, "d", 10],
    [4, "p", 6],
    [5, "s", 2],
    [4, "d", 10],
    [5, "p", 6],
    [6, "s", 2],
    [4, "f", 14],
    [5, "d", 10],
    [6, "p", 6],
    [7, "s", 2],
    [5, "f", 14],
    [6, "d", 10],
    [7, "p", 6]
];

function getElectronConfiguration(number) {
    let remaining = number;
    const result = [];

    for (const [shell, orbital, capacity] of orbitals) {
        if (remaining <= 0) break;

        const electrons = Math.min(remaining, capacity);

        result.push(`${shell}${orbital}${electrons}`);
        remaining -= electrons;
    }

    return result.join(" ");
}

// =====================================
// DISPLAY ALL ELEMENTS
// =====================================

const table = document.getElementById("periodicTable");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const details = document.getElementById("elementDetails");

function displayElements(data) {

    table.innerHTML = "";

    data.forEach(element => {

        const card = document.createElement("div");

        const categoryClass = element.category.replaceAll(" ", "-");

        card.className = `element ${categoryClass}`;

        card.style.gridColumn = element.group;
        card.style.gridRow = element.period;

        card.innerHTML = `
            <span class="number">${element.number}</span>
            <span class="symbol">${element.symbol}</span>
            <span class="name">${element.name}</span>
            <span class="mass">${element.mass}</span>
        `;

        card.addEventListener("click", () => {
            showDetails(element);
        });

        table.appendChild(card);
    });

    if (data.length === 0) {
        table.innerHTML =
            "<p style='padding:20px'>No element found!</p>";
    }
}

// =====================================
// SHOW ELEMENT DETAILS
// =====================================

function showDetails(element) {

    details.innerHTML = `
        <h2>${element.name} (${element.symbol})</h2>

        <div class="detail-grid">

            <p><strong>Atomic Number:</strong>
            ${element.number}</p>

            <p><strong>Atomic Mass:</strong>
            ${element.mass} u</p>

            <p><strong>Symbol:</strong>
            ${element.symbol}</p>

            <p><strong>Category:</strong>
            ${element.category}</p>

            <p><strong>Period:</strong>
            ${element.period}</p>

            <p><strong>Group:</strong>
            ${element.group}</p>

            <p class="configuration">
            <strong>Electron Configuration:</strong><br>
            ${getElectronConfiguration(element.number)}
            </p>

        </div>
    `;
}

// =====================================
// SEARCH ELEMENT
// =====================================

function filterElements() {

    const searchText = searchInput.value.toLowerCase().trim();

    const selectedCategory = categoryFilter.value;

    const filtered = elements.filter(element => {

        const matchesSearch =
            element.name.toLowerCase().includes(searchText) ||
            element.symbol.toLowerCase().includes(searchText) ||
            String(element.number) === searchText;

        const matchesCategory =
            selectedCategory === "all" ||
            element.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayElements(filtered);
}

// =====================================
// EVENT LISTENERS
// =====================================

searchInput.addEventListener("input", filterElements);

categoryFilter.addEventListener("change", filterElements);

// =====================================
// INITIALIZE WEBSITE
// =====================================

displayElements(elements);

console.log("Periodic Table Loaded:", elements.length);
