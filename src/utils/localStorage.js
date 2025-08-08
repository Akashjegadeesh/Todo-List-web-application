export const loadTodos = () => {
  try {
    return JSON.parse(localStorage.getItem("todos")) || [];
  } catch (e) {
    return [];
  }
};

export const saveTodos = (todos) => {
  localStorage.setItem("todos", JSON.stringify(todos));
};
