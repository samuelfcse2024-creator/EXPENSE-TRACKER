const form =
document.getElementById("transactionForm");

const title =
document.getElementById("title");

const amount =
document.getElementById("amount");

const type =
document.getElementById("type");

const balance =
document.getElementById("balance");

const transactionList =
document.getElementById("transactionList");


let transactions = [];


form.addEventListener("submit", function(e){

    e.preventDefault();

    const transaction = {

        id: Date.now(),

        title: title.value,

        amount: Number(amount.value),

        type: type.value
    };

    transactions.push(transaction);

    updateUI();

    form.reset();
});


function updateUI(){

    transactionList.innerHTML = "";

    let total = 0;

    transactions.forEach(transaction => {

        const li =
        document.createElement("li");

        li.innerHTML = `

            ${transaction.title}
            - ₹${transaction.amount}

            (${transaction.type})

            <button
                class="delete-btn"
                onclick="deleteTransaction(${transaction.id})"
            >
                X
            </button>
        `;

        transactionList.appendChild(li);

        if(transaction.type === "income"){

            total += transaction.amount;

        }else{

            total -= transaction.amount;
        }

    });

    balance.innerText = `₹${total}`;
}


function deleteTransaction(id){

    transactions =
    transactions.filter(
        transaction => transaction.id !== id
    );

    updateUI();
}