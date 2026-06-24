// In-memory storage for todos
let todos = [
  {
    id: 1,
    title: "Sample Todo",
    description: "This is a sample todo",
    completed: false,
  },
];
let nextId = 2;

// Get all todos
const getAllTodos = (req, res) => {
  res.status(200).json({
    success: true,
    message: "All todos retrieved successfully",
    data: todos,
  });
};

// Create a new todo
const createTodo = (req, res) => {
  const { title, description, completed } = req.body;

  // Validation
  if (!title) {
    return res.status(400).json({
      success: false,
      message: "Title is required",
    });
  }

  const newTodo = {
    id: nextId++,
    title,
    description: description || "",
    completed: completed || false,
  };

  todos.push(newTodo);

  res.status(201).json({
    success: true,
    message: "Todo created successfully",
    data: newTodo,
  });
};

// Get a single todo by ID
const getTodoById = (req, res) => {
  const { id } = req.params;
  const todo = todos.find((t) => t.id === parseInt(id));

  if (!todo) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Todo retrieved successfully",
    data: todo,
  });
};




// Update a todo
const updateTodo = (req, res) => {
  const { id } = req.params;
  const { title, description, completed } = req.body;

  const todo = todos.find((t) => t.id === parseInt(id));

  if (!todo) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  }

  // Update fields if provided
  if (title !== undefined) todo.title = title;
  if (description !== undefined) todo.description = description;
  if (completed !== undefined) todo.completed = completed;

  res.status(200).json({
    success: true,
    message: "Todo updated successfully",
    data: todo,
  });
};

// Delete a todo
const deleteTodo = (req, res) => {
  const { id } = req.params;
  const index = todos.findIndex((t) => t.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  }

  const deletedTodo = todos.splice(index, 1);

  res.status(200).json({
    success: true,
    message: "Todo deleted successfully",
    data: deletedTodo[0],
  });
};

module.exports = {
  getAllTodos,
  createTodo,
  getTodoById,
  updateTodo,
  deleteTodo,
};
