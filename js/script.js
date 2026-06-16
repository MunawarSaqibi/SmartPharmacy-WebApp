
/* ==========================================
   LOGIN SYSTEM
========================================== */

const loginForm = document.getElementById("loginForm");

if(loginForm){

    loginForm.addEventListener("submit", function(e){

        e.preventDefault();

        const username =
        document.getElementById("username").value;

        const password =
        document.getElementById("password").value;

        if(username === "admin" &&
           password === "admin123"){

            showToast(
                "✓ Login Successful",
                "success"
            );

            setTimeout(() => {

                window.location.href =
                "dashboard.html";

            },1500);

        }else{

            showToast(
                "✕ Invalid Username or Password",
                "error"
            );
        }
    });
}

/* ==========================================
   TOAST FUNCTION
========================================== */

function showToast(message,type){

    const toast =
    document.createElement("div");

    toast.className =
    type === "success"
    ? "toast-success"
    : "toast-error";

    toast.innerHTML = message;

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.remove();

    },2500);
}

/* ==========================================
   SIDEBAR
========================================== */

const menuBtn =
document.getElementById("menuBtn");

const sidebar =
document.getElementById("sidebar");

if(menuBtn && sidebar){

    menuBtn.addEventListener("click",()=>{

        sidebar.classList.toggle("active");

    });
}

/* ==========================================
   LOGOUT
========================================== */

const logoutBtn =
document.getElementById("logoutBtn");

if(logoutBtn){

    logoutBtn.addEventListener("click",()=>{

        showToast(
            "✓ Logged Out Successfully",
            "success"
        );

        setTimeout(()=>{

            window.location.href =
            "index.html";

        },1500);

    });
}

/* ==========================================
   BAR CHART
========================================== */

const barChart =
document.getElementById("salesBarChart");

if(barChart && window.Chart){

    new Chart(barChart,{

        type:"bar",

        data:{

            labels:[
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun"
            ],

            datasets:[{

                label:"Sales (₹)",

                data:[
                    45000,
                    52000,
                    63000,
                    58000,
                    70000,
                    82000
                ],

                backgroundColor:[
                    "rgba(16,185,129,.8)",
                    "rgba(16,185,129,.8)",
                    "rgba(16,185,129,.8)",
                    "rgba(16,185,129,.8)",
                    "rgba(16,185,129,.8)",
                    "rgba(16,185,129,.8)"
                ],

                borderRadius:10
            }]
        },

        options:{

            responsive:true,

            plugins:{
                legend:{
                    labels:{
                        color:"white"
                    }
                }
            },

            scales:{

                x:{
                    ticks:{
                        color:"white"
                    }
                },

                y:{
                    ticks:{
                        color:"white"
                    }
                }
            }
        }
    });
}

/* ==========================================
   PIE CHART
========================================== */

const pieChart =
document.getElementById("salesPieChart");

if(pieChart && window.Chart){

    new Chart(pieChart,{

        type:"pie",

        data:{

            labels:[
                "Antibiotics",
                "Painkillers",
                "Diabetes",
                "Vitamins",
                "Others"
            ],

            datasets:[{

                data:[
                    35,
                    25,
                    20,
                    15,
                    5
                ],

                backgroundColor:[
                    "#10b981",
                    "#059669",
                    "#34d399",
                    "#6ee7b7",
                    "#a7f3d0"
                ]
            }]
        },

        options:{

            responsive:true,

            plugins:{

                legend:{
                    labels:{
                        color:"white"
                    }
                }
            }
        }
    });
}

/* ==========================================
   LOW STOCK PREDICTION
========================================== */

function calculateDaysLeft(
    stock,
    dailyUsage
){

    return Math.floor(
        stock / dailyUsage
    );
}

console.log(
    "Prediction Ready"
);

/* ==========================================
   BILLING MODULE
========================================== */

let grandTotal = 0;

/* ==========================================
   AUTO EXPIRY DATE FROM BATCH CODE
========================================== */

const batchCode = document.getElementById("batchCode");
const expiryDate = document.getElementById("expiryDate");

if(batchCode){

    batchCode.addEventListener("keyup", function(){

        if(batchCode.value.trim() !== ""){

            const today = new Date();

            const futureDate = new Date(
                today.getFullYear() + 1,
                today.getMonth() + 6,
                today.getDate()
            );

            expiryDate.value =
            futureDate.toLocaleDateString("en-GB");

        }
        else{

            expiryDate.value = "";
        }

    });

}

/* ==========================================
   ADD MEDICINE
========================================== */

const addBtn =
document.getElementById("addMedicineBtn");

if(addBtn){

    addBtn.addEventListener("click", function(){

        const medicine =
        document.getElementById("medicineName").value;

        const batch =
        document.getElementById("batchCode").value;

        const expiry =
        document.getElementById("expiryDate").value;

        const qty =
        document.getElementById("quantity").value;

        const price =
        document.getElementById("price").value;

        if(
            medicine === "" ||
            batch === "" ||
            qty === "" ||
            price === ""
        ){
            alert("Please fill all fields");
            return;
        }

        const amount =
        Number(qty) * Number(price);

        grandTotal += amount;

        document.getElementById(
            "grandTotal"
        ).innerText = grandTotal;

        const table =
        document.getElementById(
            "billTableBody"
        );

        const row =
        document.createElement("tr");

        row.innerHTML = `
            <td>${medicine}</td>
            <td>${batch}</td>
            <td>${expiry}</td>
            <td>${qty}</td>
            <td>₹${price}</td>
            <td>₹${amount}</td>
        `;

        table.appendChild(row);

        document.getElementById(
            "medicineName"
        ).value = "";

        document.getElementById(
            "batchCode"
        ).value = "";

        document.getElementById(
            "expiryDate"
        ).value = "";

        document.getElementById(
            "quantity"
        ).value = "";

        document.getElementById(
            "price"
        ).value = "";

    });

}

/* ==========================================
   GENERATE BILL
========================================== */

const generateBtn =
document.getElementById("generateBillBtn");

if(generateBtn){

    generateBtn.addEventListener("click", function(){

        alert("Bill Generated Successfully");

    });

}

/* ==========================================
   PRINT BILL
========================================== */

const printBtn =
document.getElementById("printBillBtn");

if(printBtn){

    printBtn.addEventListener("click", function(){

        window.print();

    });

}

/* ==========================================
   EMAIL BILL
========================================== */

const emailBtn =
document.getElementById("emailBillBtn");

if(emailBtn){

    emailBtn.addEventListener("click", function(){

        alert(
            "Demo: Bill sent to Email"
        );

    });

}

/* ==========================================
   EXPIRY PAGE
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

    const expiryTables =
    document.querySelectorAll(".table-section table");

    if(expiryTables.length > 0){

        showExpiryAlert();

        highlightExpiryRows();
    }

});

/* ==========================================
   POPUP ALERT
========================================== */

function showExpiryAlert(){

    const popup =
    document.createElement("div");

    popup.className =
    "expiry-popup";

    popup.innerHTML =
    "⚠ 3 Critical Medicines Expiring Soon";

    document.body.appendChild(popup);

    setTimeout(()=>{

        popup.remove();

    },5000);
}

/* ==========================================
   HIGHLIGHT ROWS
========================================== */

function highlightExpiryRows(){

    const rows =
    document.querySelectorAll("tbody tr");

    rows.forEach(row=>{

        const cells =
        row.querySelectorAll("td");

        if(cells.length < 6) return;

        const lastColumn =
        cells[cells.length - 1]
        .innerText
        .toLowerCase();

        if(lastColumn.includes("expired")){

            row.classList.add(
                "expired-row"
            );
        }

        if(lastColumn.includes("days")){

            row.classList.add(
                "warning-row"
            );
        }

    });

}

function addMedicine() {
    const nameField = document.getElementById("medicineName");
    const batchField = document.getElementById("batchNo");
    const priceField = document.getElementById("price");
    const qtyField = document.getElementById("quantity");
    const expiryField = document.getElementById("expiryDate");
    const tableBody = document.getElementById("medicineTable");

    if (!nameField || !batchField || !priceField || !qtyField || !expiryField || !tableBody) return;

    const name = nameField.value.trim();
    const batch = batchField.value.trim();
    const price = priceField.value.trim();
    const qty = qtyField.value.trim();
    const expiry = expiryField.value.trim();

    if (!name || !batch || !price || !qty || !expiry) {
        alert("Please fill all fields");
        return;
    }

    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${Date.now()}</td>
        <td>${name}</td>
        <td>${batch}</td>
        <td>₹${price}</td>
        <td>${qty}</td>
        <td>${expiry}</td>
        <td><button type="button" class="primary-btn" onclick="removeMedicineRow(this)">Delete</button></td>
    `;

    tableBody.appendChild(row);

    nameField.value = "";
    batchField.value = "";
    priceField.value = "";
    qtyField.value = "";
    expiryField.value = "";
}

function removeMedicineRow(button) {
    const row = button.closest("tr");
    if (row) row.remove();
}

function searchMedicine() {
    const searchInput = document.getElementById("searchInput");
    if (!searchInput) return;

    const query = searchInput.value.toLowerCase();
    const rows = document.querySelectorAll("#medicineTable tr");

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(query) ? "" : "none";
    });
}
