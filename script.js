// ----- helpers -----
const pool = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789";
const randInt = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const code = len => Array.from({ length: len }, () => pool[randInt(0, pool.length - 1)]).join("");
const clock = () =>
`${String(randInt(0, 23)).padStart(2, "0")}:${String(randInt(0, 59)).padStart(2, "0")}`;

// Build status cell
function statusCell() {
const ok = Math.random() < 0.75; return ok ? `<span class="status-block status-ok">On Time</span>`
    : `<span class="status-block status-bad">Delayed</span>`;
    }

    // Build one row
    function makeRow() {
    return `<tr>
        <td>${code(15)}</td>
        <td>${code(15)}</td>
        <td>${Math.random() < 0.5 ? "Line A" : "Line B" }</td>
        <td>${Math.random() < 0.5 ? "PC-Store" : "Line-Store" }</td>
        <td>${clock()}</td>
        <td>${clock()}</td>
        <td class="status-cell">${statusCell()}</td>
    </tr>`;
    }

    // Fill panels with rows
    function rowsForPanel(panel) {
    const theadH = panel.querySelector("thead").getBoundingClientRect().height;
    const available = panel.clientHeight - theadH;
    const targetRowHeight = 64;
    let n = Math.max(6, Math.round(available / targetRowHeight));
    n = Math.min(18, Math.max(6, n));
    return n;
    }
    function fillPanel(tbody) {
    const panel = tbody.closest(".panel");
    const rows = rowsForPanel(panel);
    tbody.innerHTML = "";
    for (let i = 0; i < rows; i++) { tbody.insertAdjacentHTML("beforeend", makeRow()); } } function refreshAll() {
        document.querySelectorAll("tbody").forEach(fillPanel); } window.addEventListener("load", refreshAll);
        window.addEventListener("resize", refreshAll);
