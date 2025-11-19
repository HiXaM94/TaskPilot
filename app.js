// Récupération des éléments DOM
const loadTasksBtn = document.getElementById("load-tasks-btn");
const addTaskBtn = document.getElementById("add-task-btn");
const clearTasksBtn = document.getElementById("clear-tasks-btn");
const searchInput = document.getElementById("search-input");
const filterOptions = document.querySelectorAll(".filter-option");
const loadingIndicator = document.getElementById("loading-indicator");
const errorMessage = document.getElementById("error-message");
const tasksContainer = document.getElementById("tasks-container");
const taskList = document.getElementById("task-list");
const statsContainer = document.getElementById("stats-container");
const emptyState = document.getElementById("empty-state");
const taskModal = document.getElementById("task-modal");
const taskForm = document.getElementById("task-form");
const modalTitle = document.getElementById("modal-title");
const cancelTaskBtn = document.getElementById("cancel-task");
const modalCloseBtn = document.querySelector(".modal-close");

// Éléments de statistiques
const totalTasksEl = document.getElementById("total-tasks");
const completedTasksEl = document.getElementById("completed-tasks");
const pendingTasksEl = document.getElementById("pending-tasks");
const highPriorityTasksEl = document.getElementById("high-priority-tasks");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");
const tasksCount = document.getElementById("tasks-count");

// Variables d'état
let tasks = [];
let currentFilter = "all";
let currentSearch = "";
let editingTaskId = null;

// URL de l'API
const API_URL = "https://jsonplaceholder.typicode.com/todos";

// Fonction pour afficher les messages d'erreur
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.style.display = "block";
}

// Fonction pour masquer les messages d'erreur
function hideError() {
  errorMessage.style.display = "none";
}

// Fonction pour afficher l'indicateur de chargement
function showLoading() {
  loadingIndicator.style.display = "block";
  tasksContainer.style.display = "none";
  statsContainer.style.display = "none";
  emptyState.style.display = "none";
  hideError();
}

// Fonction pour masquer l'indicateur de chargement
function hideLoading() {
  loadingIndicator.style.display = "none";
}

// Fonction pour afficher les statistiques
function updateStats() {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const highPriorityTasks = tasks.filter(
    (task) => task.priority === "high"
  ).length;

  totalTasksEl.textContent = totalTasks;
  completedTasksEl.textContent = completedTasks;
  pendingTasksEl.textContent = pendingTasks;
  highPriorityTasksEl.textContent = highPriorityTasks;

  // Mettre à jour la barre de progression
  const progressPercentage =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  progressFill.style.width = `${progressPercentage}%`;
  progressText.textContent = `${progressPercentage}% complété`;
  tasksCount.textContent = `${completedTasks}/${totalTasks} tâches`;

  statsContainer.style.display = "grid";
}

// Fonction pour afficher les tâches
function displayTasks() {
  // Filtrer les tâches selon le filtre actuel et la recherche
  let filteredTasks = tasks;

  // Appliquer le filtre
  if (currentFilter === "completed") {
    filteredTasks = filteredTasks.filter((task) => task.completed);
  } else if (currentFilter === "pending") {
    filteredTasks = filteredTasks.filter((task) => !task.completed);
  } else if (currentFilter === "high") {
    filteredTasks = filteredTasks.filter((task) => task.priority === "high");
  }

  // Appliquer la recherche
  if (currentSearch) {
    const searchTerm = currentSearch.toLowerCase();
    filteredTasks = filteredTasks.filter(
      (task) =>
        task.title.toLowerCase().includes(searchTerm) ||
        (task.description &&
          task.description.toLowerCase().includes(searchTerm))
    );
  }

  // Vider la liste actuelle
  taskList.innerHTML = "";

  // Afficher l'état vide si nécessaire
  if (filteredTasks.length === 0) {
    tasksContainer.style.display = "none";
    emptyState.style.display = "block";
    return;
  }

  // Ajouter chaque tâche à la liste
  filteredTasks.forEach((task) => {
    const taskItem = document.createElement("div");
    taskItem.className = `task-item ${task.completed ? "completed" : ""} ${
      task.priority === "high" ? "high-priority" : ""
    }`;

    taskItem.innerHTML = `
                    <div class="task-header">
                        <div class="task-title">${task.title}</div>
                        <div class="task-actions">
                            <button class="task-action edit" data-id="${
                              task.id
                            }">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="task-action delete" data-id="${
                              task.id
                            }">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                    <div class="task-description">${
                      task.description || "Aucune description"
                    }</div>
                    <div class="task-meta">
                        <span class="task-priority priority-${task.priority}">
                            <i class="fas fa-flag"></i> ${
                              task.priority === "high"
                                ? "Haute"
                                : task.priority === "medium"
                                ? "Moyenne"
                                : "Faible"
                            }
                        </span>
                        <div class="task-status">
                            <label class="status-toggle">
                                <input type="checkbox" ${
                                  task.completed ? "checked" : ""
                                } data-id="${task.id}">
                                <span class="status-slider"></span>
                            </label>
                            <span>${
                              task.completed ? "Terminée" : "En cours"
                            }</span>
                        </div>
                    </div>
                `;

    taskList.appendChild(taskItem);
  });

  // Afficher le conteneur des tâches
  tasksContainer.style.display = "block";
  emptyState.style.display = "none";

  // Mettre à jour les statistiques
  updateStats();

  // Ajouter les événements aux boutons d'action
  document.querySelectorAll(".task-action.edit").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const taskId = parseInt(e.currentTarget.getAttribute("data-id"));
      editTask(taskId);
    });
  });

  document.querySelectorAll(".task-action.delete").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const taskId = parseInt(e.currentTarget.getAttribute("data-id"));
      deleteTask(taskId);
    });
  });

  document.querySelectorAll(".status-toggle input").forEach((toggle) => {
    toggle.addEventListener("change", (e) => {
      const taskId = parseInt(e.target.getAttribute("data-id"));
      toggleTaskStatus(taskId);
    });
  });
}

// Fonction pour récupérer les tâches depuis l'API
async function fetchTasks() {
  try {
    showLoading();
    loadTasksBtn.disabled = true;

    // Simulation d'un délai pour mieux voir l'indicateur de chargement
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const apiTasks = await response.json();

    // Transformer les tâches de l'API pour notre application
    tasks = apiTasks.slice(0, 10).map((task) => ({
      id: task.id,
      title: task.title,
      description: `Tâche récupérée depuis l'API avec l'ID ${task.id}`,
      completed: task.completed,
      priority:
        task.id % 3 === 0 ? "high" : task.id % 3 === 1 ? "medium" : "low",
    }));

    // Afficher les tâches
    displayTasks();
  } catch (error) {
    console.error("Erreur lors de la récupération des tâches:", error);
    showError(`Impossible de charger les tâches: ${error.message}`);
  } finally {
    hideLoading();
    loadTasksBtn.disabled = false;
  }
}

// Fonction pour ajouter une nouvelle tâche
function addTask(taskData) {
  const newId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;

  const newTask = {
    id: newId,
    title: taskData.title,
    description: taskData.description,
    completed: false,
    priority: taskData.priority,
  };

  tasks.unshift(newTask);
  displayTasks();
}

// Fonction pour modifier une tâche existante
function updateTask(taskId, taskData) {
  const taskIndex = tasks.findIndex((task) => task.id === taskId);

  if (taskIndex !== -1) {
    tasks[taskIndex] = {
      ...tasks[taskIndex],
      title: taskData.title,
      description: taskData.description,
      priority: taskData.priority,
    };

    displayTasks();
  }
}

// Fonction pour éditer une tâche
function editTask(taskId) {
  const task = tasks.find((t) => t.id === taskId);

  if (task) {
    editingTaskId = taskId;
    document.getElementById("task-id").value = taskId;
    document.getElementById("task-title").value = task.title;
    document.getElementById("task-description").value = task.description || "";
    document.getElementById("task-priority").value = task.priority;

    modalTitle.textContent = "Modifier la tâche";
    taskModal.style.display = "flex";
  }
}

// Fonction pour supprimer une tâche
function deleteTask(taskId) {
  if (confirm("Êtes-vous sûr de vouloir supprimer cette tâche ?")) {
    tasks = tasks.filter((task) => task.id !== taskId);
    displayTasks();
  }
}

// Fonction pour basculer le statut d'une tâche
function toggleTaskStatus(taskId) {
  const taskIndex = tasks.findIndex((task) => task.id === taskId);

  if (taskIndex !== -1) {
    tasks[taskIndex].completed = !tasks[taskIndex].completed;
    displayTasks();
  }
}

// Fonction pour ouvrir le modal d'ajout
function openAddTaskModal() {
  editingTaskId = null;
  taskForm.reset();
  document.getElementById("task-id").value = "";
  modalTitle.textContent = "Nouvelle tâche";
  taskModal.style.display = "flex";
}

// Fonction pour fermer le modal
function closeModal() {
  taskModal.style.display = "none";
}

// Initialisation des événements
loadTasksBtn.addEventListener("click", fetchTasks);

addTaskBtn.addEventListener("click", openAddTaskModal);

clearTasksBtn.addEventListener("click", () => {
  if (
    tasks.length > 0 &&
    confirm("Êtes-vous sûr de vouloir supprimer toutes les tâches ?")
  ) {
    tasks = [];
    displayTasks();
  }
});

searchInput.addEventListener("input", (e) => {
  currentSearch = e.target.value;
  displayTasks();
});

filterOptions.forEach((option) => {
  option.addEventListener("click", () => {
    filterOptions.forEach((opt) => opt.classList.remove("active"));
    option.classList.add("active");
    currentFilter = option.getAttribute("data-filter");
    displayTasks();
  });
});

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const taskData = {
    title: document.getElementById("task-title").value,
    description: document.getElementById("task-description").value,
    priority: document.getElementById("task-priority").value,
  };

  if (editingTaskId) {
    updateTask(editingTaskId, taskData);
  } else {
    addTask(taskData);
  }

  closeModal();
});

cancelTaskBtn.addEventListener("click", closeModal);
modalCloseBtn.addEventListener("click", closeModal);

// Fermer le modal en cliquant à l'extérieur
window.addEventListener("click", (e) => {
  if (e.target === taskModal) {
    closeModal();
  }
});

// Initialisation de l'application
updateStats();
