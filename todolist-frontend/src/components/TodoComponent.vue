<script setup>
    import { onMounted, ref } from 'vue';
    import axios from 'axios';

    const newTodo = ref('');
    const todos = ref([]);

    const showModal = ref(false);
    const editingTodo = ref(null);
    const editedText = ref('');

    // GET
    async function fetchTasks() {
        try {
            const { data } = await axios.get('/api/tasks');
            todos.value = data;
        } catch (error) {
            console.error("Fetch error:", error);
        }
    }

    // POST
    async function createTask(text) {
        try {
            const { data } = await axios.post('/api/tasks', { text });
            return data; 
        } catch (error) {
            console.error("Create error:", error);
        }
    }

    // DELETE
    async function deleteTask(id) {
        try {
            await axios.delete(`/api/tasks/${id}`);
            todos.value = todos.value.filter(task => task.id !== id);
        } catch (error) {
            console.error("Delete error:", error);
        }
    }

    // PUT
    async function updateTask(todoId, newText) {
        try {
            const { data } = await axios.put(`/api/tasks/${todoId}`, { text: newText });
            const idx = todos.value.findIndex(t => t.id === todoId);
            if (idx !== -1) {
            todos.value[idx].text = data.text;
            }
            closeModal();
        } catch (error) {
            console.error("Update error:", error);
        }
    }

    // Add Todo
    async function addTodo() {
        if (!newTodo.value.trim()) return;
        const newTask = await createTask(newTodo.value);
        if (newTask) todos.value.push(newTask);
        newTodo.value = '';
    }

    // Remove Todo
    async function removeTodo(todo) {
     await deleteTask(todo.id);
    }

    // Open modal for editing
    function openModal(todo) {
        editingTodo.value = todo;
        editedText.value = todo.text;
        showModal.value = true;
    }

    // Close modal
    function closeModal() {
        showModal.value = false;
        editingTodo.value = null;
        editedText.value = '';
    }

    onMounted(() => {
        fetchTasks();
    });
</script>


<template>
  <div id="containerr" style="text-align: center; display: inline-block; width: 49%;"> 
    <form @submit.prevent="addTodo">
      <input autofocus placeholder="add your text here" id='inptBtn' v-model="newTodo">
      <button id="addBtn">Add Todo</button>     
    </form>

    <ul>
      <li v-for="(item, index) in todos" :key="item.id">  
        <span @click="openModal(item)" style="cursor:pointer;">
          {{ index + 1 }}. {{ item.text }}
        </span>
        <button style='height: 39px; width: 39px; border-radius: 23px;' @click="removeTodo(item)">X</button>
      </li>
    </ul>

    <router-link to="/">
      <button style="width: 157px;">Back to Home</button>
    </router-link>

    <!-- Modal -->
    <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
  <div class="modal-content">
    <h3>Edit Todo</h3>
    <input v-model="editedText" placeholder="Update todo text" />
    <div class="modal-actions">
      <button @click="updateTask(editingTodo.id, editedText)">OK</button>
      <button @click="closeModal">Cancel</button>
    </div>
  </div>
</div>
  </div>
</template>


<style scoped> 
    body {
        display: flex;
        justify-content: center;
        align-items: center;
        height: auto;
        margin: 0;
    }

    form {
        display: flex;
        padding-left: 12px;
        padding-right: 12px;
        margin-bottom: 23px;
        flex-direction: column;
        align-items: center;
        border: 2px solid #ccc;
        border-radius: 34px;
        padding-top: 34px;
        padding-bottom: 34px;
        background-color: transparent;
    }

    input {
        margin-bottom: 10px;
        padding: 10px;
        border-radius: 5px;
        color: black;
    }

    #inptBtn {
        border-radius: 23px;
        height: 59px;
        margin-bottom: 5%;
        width: 89%;
        background: transparent;
        color: white; 
    }

    #addBtn {
        width: 50%;
        border: 1px solid white !important;
    }

    button {
        padding: 10px;
        background-color: transparent;
        color: white;
        border: none;
        padding: 12px;
        border-radius: 12px;
        cursor: pointer;
    }

    button:hover {
        background-color: #aaaaaa23;
    }

    ul {
        list-style-type: none;
        padding: 0;
    }

    li {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
        padding: 10px;
        border: 1px solid #ffffff4a;
        border-radius: 23px;
        background-color: transparent;
        color: white;
    }

    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .modal-content {
        background: white;
        padding: 20px;
        border-radius: 12px;
        width: 300px;
        text-align: center;
        color: black;
    }

    .modal-actions {
        margin-top: 15px;
        display: flex;
        justify-content: space-around;
        color: black;
    }

    .modal-actions button {
        padding: 10px;
        background-color: transparent;
        color: black;
        border: none;
        padding: 12px;
        border-radius: 12px;
        cursor: pointer;
        border: 1px solid #ffffff4a;
    }
</style>
