const CORRECT_PASSWORD = "kila2025";

function checkPassword() {
    const p = document.getElementById("password").value;
    if (p === CORRECT_PASSWORD) {
        document.getElementById("login-screen").style.display = "none";
        document.getElementById("form-screen").style.display = "block";
    } else {
        document.getElementById("error").innerText = "Incorrect password!";
    }
}

const activities = [
    "Casual Leave",
    "Compensatory Off",
    "Working on Holiday",
    "Regular Working Day",
    "Additional Leave"
];

let container = document.getElementById("activity-table");

for (let day = 1; day <= 30; day++) {
    const date = `2025-11-${String(day).padStart(2, '0')}`;

    let row = document.createElement("div");
    row.className = "row";

    let col1 = document.createElement("div");
    col1.innerText = date;

    let col2 = document.createElement("div");
    let select = document.createElement("select");

    activities.forEach(a => {
        let opt = document.createElement("option");
        opt.value = a;
        opt.innerText = a;
        select.appendChild(opt);
    });

    col2.appendChild(select);
    row.appendChild(col1);
    row.appendChild(col2);

    container.appendChild(row);
}

function downloadExcel() {
    let rows = [];
    rows.push([
        "Expert Name", "Block", "District",
        "CL Availed", "CL Remaining",
        "Comp Off Availed", "Comp Off Remaining",
        "Name", "Date", "Signature",
        "Date", "Activity"
    ]);

    const expert = document.getElementById("expert_name").value;
    const block = document.getElementById("block").value;
    const district = document.getElementById("district").value;
    const clA = document.getElementById("cl_availed").value;
    const clR = document.getElementById("cl_remaining").value;
    const compA = document.getElementById("comp_availed").value;
    const compR = document.getElementById("comp_remaining").value;
    const name = document.getElementById("name").value;
    const date = document.getElementById("date").value;
    const signature = document.getElementById("signature").value;

    let selects = container.querySelectorAll("select");
    let day = 1;

    selects.forEach(sel => {
        const d = `2025-11-${String(day).padStart(2, '0')}`;
        rows.push([
            expert, block, district,
            clA, clR,
            compA, compR,
            name, date, signature,
            d, sel.value
        ]);
        day++;
    });

    let csvContent = "data:text/csv;charset=utf-8," 
        + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Leave_Form_November.csv");
    document.body.appendChild(link);

    link.click();
}
