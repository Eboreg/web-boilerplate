import "./style.scss";

interface Line {
    title: string;
    from: Date;
    to: Date;
}

const swedishPrimes: Line[] = [
    { title: "Erik Gustaf Boström", from: new Date(1891, 6, 10), to: new Date(1900, 8, 12) },
    { title: "Fredrik von Otter", from: new Date(1900, 8, 12), to: new Date(1902, 6, 5) },
    { title: "Erik Gustaf Boström", from: new Date(1902, 6, 5), to: new Date(1905, 3, 13) },
    { title: "Johan Ramstedt", from: new Date(1905, 3, 13), to: new Date(1905, 7, 2) },
    { title: "Christian Lundeberg", from: new Date(1905, 7, 2), to: new Date(1905, 10, 7) },
    { title: "Karl Staaff", from: new Date(1905, 10, 7), to: new Date(1906, 4, 29) },
    { title: "Arvid Lindman", from: new Date(1906, 4, 29), to: new Date(1911, 9, 7) },
    { title: "Karl Staaff", from: new Date(1911, 9, 7), to: new Date(1914, 1, 17) },
    { title: "Hjalmar Hammarskjöld", from: new Date(1914, 1, 17), to: new Date(1917, 2, 30) },
    { title: "Carl Swartz", from: new Date(1917, 2, 30), to: new Date(1917, 9, 19) },
    { title: "Nils Edén", from: new Date(1917, 9, 19), to: new Date(1920, 2, 10) },
    { title: "Hjalmar Branting", from: new Date(1920, 2, 10), to: new Date(1920, 9, 27) },
    { title: "Louis De Geer d.y.", from: new Date(1920, 9, 27), to: new Date(1921, 1, 23) },
    { title: "Oscar von Sydow", from: new Date(1921, 1, 23), to: new Date(1921, 9, 13) },
    { title: "Hjalmar Branting", from: new Date(1921, 9, 13), to: new Date(1923, 3, 19) },
    { title: "Ernst Trygger", from: new Date(1923, 3, 19), to: new Date(1924, 9, 18) },
    { title: "Hjalmar Branting", from: new Date(1924, 9, 18), to: new Date(1925, 0, 24) },
    { title: "Rickard Sandler", from: new Date(1925, 0, 24), to: new Date(1926, 5, 7) },
    { title: "Carl Gustaf Ekman", from: new Date(1926, 5, 7), to: new Date(1928, 9, 2) },
    { title: "Arvid Lindman", from: new Date(1928, 9, 2), to: new Date(1930, 5, 7) },
    { title: "Carl Gustaf Ekman", from: new Date(1930, 5, 7), to: new Date(1932, 7, 6) },
    { title: "Felix Hamrin", from: new Date(1932, 7, 6), to: new Date(1932, 8, 24) },
    { title: "Per Albin Hansson", from: new Date(1932, 8, 24), to: new Date(1936, 5, 19) },
    { title: "Axel Pehrsson-Bramstorp", from: new Date(1936, 5, 19), to: new Date(1936, 8, 28) },
    { title: "Per Albin Hansson", from: new Date(1936, 8, 28), to: new Date(1946, 9, 6) },
    { title: "Östen Undén", from: new Date(1946, 9, 6), to: new Date(1946, 9, 11) },
    { title: "Tage Erlander", from: new Date(1946, 9, 11), to: new Date(1969, 9, 14) },
    { title: "Olof Palme", from: new Date(1969, 9, 14), to: new Date(1976, 9, 8) },
    { title: "Thorbjörn Fälldin", from: new Date(1976, 9, 8), to: new Date(1978, 9, 18) },
    { title: "Ola Ullsten", from: new Date(1978, 9, 18), to: new Date(1979, 9, 12) },
    { title: "Thorbjörn Fälldin", from: new Date(1979, 9, 12), to: new Date(1982, 9, 8) },
    { title: "Olof Palme", from: new Date(1982, 9, 8), to: new Date(1986, 1, 28) },
    { title: "Ingvar Carlsson", from: new Date(1986, 2, 1), to: new Date(1991, 9, 4) },
    { title: "Carl Bildt", from: new Date(1991, 9, 4), to: new Date(1994, 9, 7) },
    { title: "Ingvar Carlsson", from: new Date(1994, 9, 7), to: new Date(1996, 2, 22) },
    { title: "Göran Persson", from: new Date(1996, 2, 22), to: new Date(2006, 9, 6) },
    { title: "Fredrik Reinfeldt", from: new Date(2006, 9, 6), to: new Date(2014, 9, 3) },
    { title: "Stefan Löfven", from: new Date(2014, 9, 3), to: new Date(2021, 10, 30) },
    { title: "Magdalena Andersson", from: new Date(2021, 10, 30), to: new Date(2022, 9, 18) },
    { title: "Ulf Kristersson", from: new Date(2022, 9, 18), to: new Date(2025, 1, 2) },
];

const russianLeaders: Line[] = [
    { title: "Nikolaj II", from: new Date(1894, 10, 1), to: new Date(1917, 2, 15) },
    { title: "Georgij Lvov", from: new Date(1917, 2, 15), to: new Date(1917, 6, 20) },
    { title: "Aleksandr Kerenskij", from: new Date(1917, 6, 21), to: new Date(1917, 10, 7) },
    { title: "Vladimir Lenin", from: new Date(1917, 10, 8), to: new Date(1924, 0, 21) },
    { title: "Josef Stalin", from: new Date(1924, 0, 21), to: new Date(1953, 2, 5) },
    { title: "Georgij Malenkov", from: new Date(1953, 2, 5), to: new Date(1953, 8, 7) },
    { title: "Nikita Chrusjtjov", from: new Date(1953, 8, 7), to: new Date(1964, 9, 14) },
    { title: "Leonid Brezjnev", from: new Date(1964, 9, 14), to: new Date(1982, 9, 10) },
    { title: "Jurij Andropov", from: new Date(1982, 9, 10), to: new Date(1984, 1, 9) },
    { title: "Konstantin Tjernenko", from: new Date(1984, 1, 9), to: new Date(1985, 2, 10) },
    { title: "Michail Gorbatjov", from: new Date(1985, 2, 11), to: new Date(1991, 11, 25) },
    { title: "Boris Jeltsin", from: new Date(1991, 11, 25), to: new Date(1999, 11, 31) },
    { title: "Vladimir Putin", from: new Date(1999, 11, 31), to: new Date(2008, 4, 7) },
    { title: "Dmitrij Medvedev", from: new Date(2008, 4, 7), to: new Date(2012, 4, 7) },
    { title: "Vladimir Putin", from: new Date(2012, 4, 7), to: new Date(2025, 1, 2) },
];

const usPresidents: Line[] = [
    { title: "William McKinley", from: new Date(1897, 2, 4), to: new Date(1901, 8, 14) },
    { title: "Theodore Roosevelt", from: new Date(1901, 8, 14), to: new Date(1909, 2, 4) },
    { title: "William Howard Taft", from: new Date(1909, 2, 4), to: new Date(1913, 2, 4) },
    { title: "Woodrow Wilson", from: new Date(1913, 2, 4), to: new Date(1921, 2, 4) },
    { title: "Warren G. Harding", from: new Date(1921, 2, 4), to: new Date(1923, 7, 2) },
    { title: "Calvin Coolidge", from: new Date(1923, 7, 2), to: new Date(1929, 2, 4) },
    { title: "Herbert Hoover", from: new Date(1929, 2, 4), to: new Date(1933, 2, 4) },
    { title: "Franklin D. Roosevelt", from: new Date(1933, 2, 4), to: new Date(1945, 3, 12) },
    { title: "Harry S. Truman", from: new Date(1945, 3, 12), to: new Date(1953, 0, 20) },
    { title: "Dwight D. Eisenhower", from: new Date(1953, 0, 20), to: new Date(1961, 0, 20) },
    { title: "John F. Kennedy", from: new Date(1961, 0, 20), to: new Date(1963, 10, 22) },
    { title: "Lyndon B. Johnson", from: new Date(1963, 10, 22), to: new Date(1969, 0, 20) },
    { title: "Richard Nixon", from: new Date(1969, 0, 20), to: new Date(1974, 7, 9) },
    { title: "Gerald Ford", from: new Date(1974, 7, 9), to: new Date(1977, 0, 20) },
    { title: "Jimmy Carter", from: new Date(1977, 0, 20), to: new Date(1981, 0, 20) },
    { title: "Ronald Reagan", from: new Date(1981, 0, 20), to: new Date(1989, 0, 20) },
    { title: "George H.W. Bush", from: new Date(1989, 0, 20), to: new Date(1993, 0, 20) },
    { title: "Bill Clinton", from: new Date(1993, 0, 20), to: new Date(2001, 0, 20) },
    { title: "George W. Bush", from: new Date(2001, 0, 20), to: new Date(2009, 0, 20) },
    { title: "Barack Obama", from: new Date(2009, 0, 20), to: new Date(2017, 0, 20) },
    { title: "Donald Trump", from: new Date(2017, 0, 20), to: new Date(2021, 0, 20) },
    { title: "Joe Biden", from: new Date(2021, 0, 20), to: new Date(2025, 0, 20) },
    { title: "Donald Trump", from: new Date(2025, 0, 20), to: new Date(2025, 1, 2) },
];

const STARTDATE = new Date(1900, 0, 1);

function msToPx(ms: number): number {
    return ms / 1000 / 60 / 60 / 24 / 365.25 * 50;
}

function addLine(parent: HTMLElement, line: Line, top: number) {
    const widthMs = line.to.getTime() - line.from.getTime();
    const widthPx = msToPx(widthMs);
    const offsetMs = line.from.getTime() - STARTDATE.getTime();
    const offsetPx = msToPx(offsetMs);
    const lineElem = document.createElement("div");
    const titleElem = document.createElement("div");

    lineElem.classList.add("line");
    lineElem.style.left = `${offsetPx}px`;
    lineElem.style.width = `${widthPx}px`;
    lineElem.style.top = `${top}rem`;
    titleElem.classList.add("line-title");
    titleElem.textContent = line.title;
    lineElem.appendChild(titleElem);

    parent.appendChild(lineElem);
}

function renderGroup(color: string, groupTitle: string, lines: Line[]) {
    const timeline = document.querySelector(".timeline");

    if (timeline instanceof HTMLElement) {
        const groupElem = document.createElement("div");
        const titleElem = document.createElement("h3");
        const linesElem = document.createElement("div");

        titleElem.classList.add("group-title");
        titleElem.textContent = groupTitle;
        linesElem.classList.add("lines");
        groupElem.appendChild(titleElem);
        groupElem.appendChild(linesElem);
        groupElem.classList.add("group", color);
        timeline.appendChild(groupElem);

        for (let idx = 0; idx < lines.length; idx++) {
            const line = lines[idx];
            const top = (idx % 4) * 2;

            addLine(linesElem, line, top);
        }
    }
}

renderGroup("yellow", "Statsministrar", swedishPrimes);
renderGroup("blue", "USA-presidenter", usPresidents);
renderGroup("red", "Ryska ledare", russianLeaders);
