const pixel = document.getElementById("px");

const range = document.getElementById("border_width");

function TablaHozzaad()
{
    const table = document.createElement("table");
    const borderCollapse = document.getElementById("collapse").checked;
    const borderRange = range.value;
    const kiemeles = document.getElementById("highlight").checked;
    const sorok = Number(document.getElementById("rows").value);
    const oszlopok = Number(document.getElementById("columns").value);
    
    for (let i = 0; i < sorok; i++) {
        const tr = document.createElement("tr");

        for (let j = 0; j < oszlopok; j++) {
            let cella;
            if (kiemeles && (i === 0 || j === 0)) {
                cella = document.createElement("th");
            } else {
                cella = document.createElement("td");
            }

            cella.style.border = borderRange + "px solid black";
            cella.innerText = Math.round(Math.random() * 9000) + 1000;

            tr.appendChild(cella);
        }
        table.appendChild(tr);
    }

    if (borderCollapse) {
        table.style.borderCollapse = "collapse";
    }

    const container = document.getElementById("container");

    container.appendChild(table);
    container.appendChild(document.createElement("hr"));
}

function Pixelek() 
{
    pixel.innerText = range.value + " px";
}

function Torles() 
{
    document.getElementById("container").innerHTML = "";
}