const register = document.querySelector("#register");
const login = document.querySelector("#login");
const dashboard = document.querySelector("#dashboard");
const register_btn = document.querySelector("#register_btn");
const login_btn = document.querySelector("#login_btn")
const show_username = document.querySelector("#show_username")


const userdata = JSON.parse(localStorage.getItem("data"));
const expanceData = JSON.parse(localStorage.getItem("transectionData")) || [];

console.log(typeof expanceData);
let updateIndex = null;
const delete_btn = document.querySelector(".delete_btn");
delete_btn.addEventListener("click", () => {
    const confirmDelete = confirm("Are you sure you want to reset all data? This action cannot be undone.")
    localStorage.removeItem("transectionData");
    if (confirmDelete) {
        alert("All data has been reset.");
        location.reload();
    }
}
)


// Register Page Show
function showRegister() {
    register.style.display = "block";
    login.style.display = "none";
    dashboard.style.display = "none";
}

// Login Page Show
function showLogin() {
    register.style.display = "none";
    login.style.display = "block";
    dashboard.style.display = "none";
}

// Dashboard Show
function showDashboard() {
    register.style.display = "none";
    login.style.display = "none";
    dashboard.style.display = "grid";
}
const loggedIn = localStorage.getItem("loggedIn");

if (loggedIn === "true") {
    showDashboard();
    show_username.innerHTML = userdata.username;
} else {
    showLogin();
}

login_btn.addEventListener("click", showLogin);

register_btn.addEventListener("click", showRegister);


const registerForm = document.querySelector("#registerform");
const loginform = document.querySelector("#loginform");
const transectionModal = document.querySelector("#transectionModal");
const addTransectionBtn = document.querySelector(".add-Transection");
const closeTransectionBtn = document.querySelector("#closeTransection");
const transectionform = document.querySelector("#transectionform");

registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    console.log("register form")
    const username = registerForm.username.value;
    const password = registerForm.password.value;

    const userdata = {
        username,
        password
    };
    console.log(userdata)
    alert(`Your username ${userdata.username} and passsword is ${userdata.password} is successfully create `)
    localStorage.setItem("data", JSON.stringify(userdata));
    showLogin()
});

loginform.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = loginform.username.value;
    const password = loginform.password.value;

    const userdata = JSON.parse(localStorage.getItem("data"));

    if (!userdata) {
        alert("Please register first.");
        return;
    }

    if (username === userdata.username && password === userdata.password) {
        localStorage.setItem("loggedIn", "true");
        showDashboard();
        console.log(userdata)
        show_username.innerHTML = userdata.username;
    } else {
        alert("Invalid Username or Password");
    }
});

const logout_btn = document.querySelector(".logout-btn");

let btn = document.querySelector("#themeBtn");

btn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});

addTransectionBtn.addEventListener("click", () => {
    transectionModal.classList.add("active");
});

closeTransectionBtn.addEventListener("click", () => {
    transectionModal.classList.remove("active");
});

transectionModal.addEventListener("click", (event) => {
    if (event.target === transectionModal) {
        transectionModal.classList.remove("active");
    }
});

function refreshUI(){

    renderTransactions();

    updateDashboard();

}

transectionform.addEventListener("submit", function (e) {
    e.preventDefault();

    const transectiontype = transectionform.transection_type.value;
    const transectionamount = transectionform.transection_amount.value;
    const transectiondate = transectionform.transection_date.value;
    const transectiondescription = transectionform.transection_description.value;
    const transectioncategory = transectionform.transection_category.value;

    const transectionData = {
        transectiontype,
        transectionamount,
        transectiondate,
        transectiondescription,
        transectioncategory
    };
    if (updateIndex !== null) {
        expanceData[updateIndex] = transectionData;
        updateIndex = null;

    } else {
        expanceData.push(transectionData);

    }
    console.log(expanceData);
    console.log(transectionData);
    if (transectiontype === "" || transectionamount === "" || transectiondate === "" || transectiondescription === "" || transectioncategory === "") {
        alert("Please fill all the fields");
        return;
    }
    localStorage.setItem("transectionData", JSON.stringify(expanceData));
    alert("Transaction added successfully!");
    transectionform.reset();
    transectionModal.classList.remove("active");
    refreshUI();
});

logout_btn.addEventListener("click", () => {
    localStorage.removeItem("loggedIn");
    showLogin()
    Q1
});



const update_username = document.querySelector("#update_username");
const update_currency = document.querySelector("#update-currency");
const update_password = document.querySelector("#update_password")
if (userdata) {
    update_username.value = userdata.username;
    update_password.value = userdata.password
}

const update_btn = document.querySelector("#update_btn")

update_btn.addEventListener("click", (e) => {
    e.preventDefault();

    userdata.username = update_username.value
    userdata.currency = update_currency.value
    userdata.password = update_password.value

    alert("Profile Update Successfully")
    localStorage.setItem("data", JSON.stringify(userdata));

})

const show_setting = document.querySelector("#show_setting");
const show_dashboard = document.querySelector("#show_dashboard");
const main_dashboard = document.querySelector(".main_dashboard")

const setting = document.querySelector(".setting")

function showSetting() {
    main_dashboard.style.display = "none";
    setting.style.display = "block";
}
function showMainDashboard() {
    main_dashboard.style.display = "block";
    setting.style.display = "none";
}

show_setting.addEventListener("click", () => {
    showSetting();
});

show_dashboard.addEventListener("click", () => {
    showMainDashboard();
});

showMainDashboard();

const currBalance = document.querySelector(".currBalance");
const totalIncome = document.querySelector(".totalIncome");
const totalExpense = document.querySelector(".totalExpense");
const totalTransactions = document.querySelector(".totalTransactions");
console.log(expanceData)



function updateDashboard() {

    const totalIncomeamount = expanceData
        .filter((transaction) =>
            transaction.transectiontype === "Income"
        )
        .reduce((total, transaction) =>
            total + Number(transaction.transectionamount)
            , 0);
    const totalExpenseamount = expanceData
        .filter((transaction) =>
            transaction.transectiontype === "Expense"
        )
        .reduce((total, transaction) =>
            total + Number(transaction.transectionamount)
            , 0);
    const balance =
        totalIncomeamount - totalExpenseamount;
    totalIncome.innerHTML =
        `${userdata.currency} ${totalIncomeamount}`;
    totalExpense.innerHTML =
        `${userdata.currency} ${totalExpenseamount}`;
    currBalance.innerHTML =
        `${userdata.currency} ${balance}`;
    totalTransactions.innerHTML =
        expanceData.length;
    let maxAmount = Math.max(
        totalIncomeamount,
        totalExpenseamount
    );
    incomeBar.style.height =
        (maxAmount ?
            (totalIncomeamount / maxAmount) * 200
            : 0) + "px";
    expenseBar.style.height =
        (maxAmount ?
            (totalExpenseamount / maxAmount) * 200
            : 0) + "px";
}

const transaction_tab = document.querySelector(".transaction_tab");


function renderTransactions() {

    transaction_tab.innerHTML = `

    <table class="transaction_table">

        <thead>

            <tr>
                <th>Date</th>
                <th>Title</th>
                <th>Category</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Action</th>
            </tr>

        </thead>


        <tbody id="transaction_body">

        </tbody>

    </table>

    `;


    const tbody = document.querySelector("#transaction_body");


    expanceData.forEach((transaction, index) => {

        tbody.innerHTML += `

        <tr>
            <td>
            ${transaction.transectiondate}
            </td>
            <td>
            ${transaction.transectiondescription}
            </td>
            <td>
            ${transaction.transectioncategory}
            </td>
            <td>
            <span class="${transaction.transectiontype}">
            ${transaction.transectiontype}
            </span>
            </td>
            <td>
            ${userdata.currency}
            ${transaction.transectionamount}
            </td>
            <td>
            <button class="edit_btn" onclick="editTransaction(${index})">
            Edit
            </button>

            <button class="delete_btn" onclick="deleteTransaction(${index})">
            Delete
            </button>
            </td>


        </tr>

        `;

    });

}
renderTransactions();

const edit_btn = document.querySelector(".edit_btn");
const delete_btn1 = document.querySelector(".delete_btn");

const editTransaction = (index) => {
    const transaction = expanceData[index];
    transectionform.transection_type.value = transaction.transectiontype;
    transectionform.transection_amount.value = transaction.transectionamount;
    transectionform.transection_date.value = transaction.transectiondate;
    transectionform.transection_description.value = transaction.transectiondescription;
    transectionform.transection_category.value = transaction.transectioncategory;

    updateIndex = index;
    transectionModal.classList.add("active");
}
edit_btn.addEventListener("click", () => {
    editTransaction();
})

const deleteTransaction = (index) => {
    const confirmDelete = confirm("Are you sure you want to delete this transaction? This action cannot be undone.");
    if (confirmDelete) {
        expanceData.splice(index, 1);
        localStorage.setItem("transectionData", JSON.stringify(expanceData));
        alert("Transaction deleted successfully!");
        renderTransactions();
    }
}
delete_btn1.addEventListener("click", () => {
    deleteTransaction();
})

const incomeBar = document.querySelector("#incomeBar");
const expenseBar = document.querySelector("#expenseBar");

renderTransactions();

updateDashboard();