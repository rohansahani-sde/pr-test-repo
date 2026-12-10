function divide(a, b) {
  return a / b;
}

function getUser(id) {
  const query = "SELECT * FROM users WHERE id = " + id;
  return db.query(query);
}
