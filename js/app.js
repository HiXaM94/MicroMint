const amountInput = document.getElementById('amount');
const saveBtn = document.getElementById('saveBtn');
const totalElement = document.getElementById('total');
const entriesElement = document.getElementById('entries'); 
const savingsList = document.getElementById('savingsList');

let savingsData = JSON.parse(localStorage.getItem('savingsData')) || [];

function init() {
    renderSavingsList();
    updateStats();
}

function formatCurrency(amount) {
    return parseFloat(amount).toFixed(2) + 'DH';
}

// Get today's date in YYYY-MM-DD format
function getToday() {
    const today = new Date();
    return today.toISOString().slice(0,10) +' '+ today.toTimeString().slice(0,5);
}

function saveToday() {
    const amount = parseFloat(amountInput.value);
    
    if (isNaN(amount) || amount <= 0) {
        alert('Veuillez saisir un montant valide supérieur à 0 DH');
        return;
    }
    
    const today = getToday();
    
    savingsData.push({ date: today, amount });
    alert('Épargne Enregistrées!');
    
    localStorage.setItem('savingsData', JSON.stringify(savingsData));
    
    renderSavingsList();
    updateStats();
    
    amountInput.value = '';
    amountInput.focus();
}

function renderSavingsList() {
    if (savingsData.length === 0) {
        savingsList.innerHTML = '<div class="empty-state">Aucune épargne enregistrée pour l\'instant</div>';
        return;
    }
    
    const sortedData = [...savingsData].sort((a, b) => {
        // Compare dates first
        const dateA = new Date(a.date);
        const dateB = new Date(b.date);
        if (dateB - dateA !== 0) return dateB - dateA;
        return 0; 
    });
    
    savingsList.innerHTML = sortedData.map(item => `
        <div class="savings-item">
            <span class="date">${getToday()}</span>
            <span class="amount">${formatCurrency(item.amount)}</span>
        </div>
    `).join('');
}

/*function formatDate(dateString) {
    const options = { month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}
*/

function updateStats() {
    const total = savingsData.reduce((sum, item) => sum += item.amount, 0);
    const entries = savingsData.length; // Count every entry
    
    totalElement.textContent = formatCurrency(total);
    entriesElement.textContent = entries;
}

saveBtn.addEventListener('click', saveToday);
amountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') saveToday();
});

window.addEventListener('DOMContentLoaded', init);