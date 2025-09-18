<template>
    <div class="book-management">
        <h1>图书管理系统后台</h1>
        <el-tabs v-model="activeTab">
            <el-tab-pane label="图书列表" name="list">
                <BookList @edit="editBook" @delete="deleteBook" />
            </el-tab-pane>
            <el-tab-pane label="添加图书" name="add">
                <AddBookForm @add="addBook" />
            </el-tab-pane>
            <el-tab-pane label="编辑图书" name="edit" v-if="bookToEdit">
                <EditBookForm :book="bookToEdit" @save="saveEditedBook" />
            </el-tab-pane>
        </el-tabs>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import BookList from '../components/BookList.vue'
import AddBookForm from '../components/AddBookForm.vue'
import EditBookForm from '../components/EditBookForm.vue'

const activeTab = ref('list')
const bookToEdit = ref(null)
const books = ref([
    { id: 1, title: 'Vue 3 实战', author: '张三', price: 59.9 },
    { id: 2, title: 'JavaScript 高级程序设计', author: '李四', price: 89.9 }
])

const addBook = (newBook) => {
    newBook.id = Date.now()
    books.value.push(newBook)
    activeTab.value = 'list'
}

const editBook = (book) => {
    bookToEdit.value = { ...book }
    activeTab.value = 'edit'
}

const saveEditedBook = (editedBook) => {
    const index = books.value.findIndex(book => book.id === editedBook.id)
    books.value[index] = editedBook
    bookToEdit.value = null
    activeTab.value = 'list'
}

const deleteBook = (bookId) => {
    books.value = books.value.filter(book => book.id !== bookId)
}
</script>

<style scoped>
.book-management {
    padding: 20px;
}
</style>