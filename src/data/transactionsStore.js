const initial = [
  { id: 1, type: 'deposit', amount: 1000 },
  { id: 2, type: 'withdrawal', amount: 500 }
];

let transactions = JSON.parse(JSON.stringify(initial));

function getAll() {
  return transactions;
}

function setAll(newArr) {
  transactions = newArr;
}

function reset() {
  transactions = JSON.parse(JSON.stringify(initial));
}

function add(t) {
  transactions.push(t);
  return t;
}

function findIndexById(id) {
  return transactions.findIndex(t => t.id === id);
}

module.exports = { getAll, setAll, reset, add, findIndexById, initial };
