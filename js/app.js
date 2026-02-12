// 1. Selección de elementos del DOM
const list = document.getElementById('list');
const form = document.getElementById('transaction-form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');
const totalBalance = document.getElementById('total-amount');

// 2. Estado de la aplicación (Simulando una tabla de BD)
// Intentamos obtener datos de localStorage o empezamos con un arreglo vacío
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// 3. Función para agregar una transacción
function addTransaction(e){
    e.preventDefault(); // Evita que el formulario se envíe

    const transaction = {
        id: Math.floor(Math.random() * 1000000), //ID Unico temporal.
        text: text.value,
        amount: +amount.value // El signo + convierte string a número
    };
    transactions.push(transaction); // Agrega la nueva transacción al arreglo
    updateDOM(); // Actualiza la interfaz
    updateLocalStorage(); // Guarda en localStorage

    text.value = ''; // Limpia el campo de texto
    amount.value = ''; // Limpia el campo de cantidad
}
// 4. Función para renderizar en pantalla
function updateDOM(){
    list.innerHTML = ''; // Limpia la lista antes de renderizar

    transactions.forEach(transaction => {
        const sign = transaction.amount < 0 ? '-' : '+'; // Determina el signo para mostrar
        const item = document.createElement('li'); // Crea un nuevo elemento de lista(<li>)

        item.classList.add(transaction.amount < 0 ? 'minus' : 'plus'); // Agrega clase según el tipo de transacción
        item.innerHTML = `${transaction.text} <span>${sign}${Math.abs(transaction.amount)}</span>
                            <button class="delete-btn" onclick="removeTransaction(${transaction.id})">Eliminar</button>`
        list.appendChild(item); // Agrega el elemento a la lista    
    });
    updateBalance(); // Actualiza el balance total
}

// 5. Lógica de cálculo (Uso de Reduce)
function updateBalance(){
    const total = transactions
                    .reduce((acc, item) => acc += item.amount, 0) // Suma todas las cantidades
                    .toFixed(2); // Limita a 2 decimales
    totalBalance.innerText = `$${total}`; // Muestra el balance total
}

// 6. Persistencia de datos (localStorage)
function updateLocalStorage(){
    localStorage.setItem('transactions', JSON.stringify(transactions)); // Guarda el arreglo de transacciones como string en localStorage
}

// 7. Eliminar transacción por ID
function removeTransaction(id){ 
    //Filtramos el arreglo para quitar las transacciones que coincidan con el ID
    transactions = transactions.filter(transaction => transaction.id !== id); // Actualizamos la interfaz y el localStorage después de eliminar
    updateLocalStorage();// Guardamos el nuevo estado en localStorage
    updateDOM(); // Actualiza la interfaz después de eliminar
}
//Inicialización de la aplicación
form.addEventListener('submit', addTransaction); // Escucha el evento de envío del formulario
updateDOM(); // Renderiza la interfaz al cargar la página