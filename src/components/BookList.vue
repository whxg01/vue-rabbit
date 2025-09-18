<template>
    <el-table :data="books" border style="width: 100%">
        <el-table-column prop="title" label="书名" />
        <el-table-column prop="author" label="作者" />
        <el-table-column prop="price" label="价格" />
        <el-table-column label="操作">
            <template #default="{ row }">
                <el-button type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
                <el-button type="danger" size="small" @click="handleDelete(row.id)">删除</el-button>
            </template>
        </el-table-column>
    </el-table>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
    books: {
        type: Array,
        default: () => []
    }
})

const emits = defineEmits(['edit', 'delete'])

const handleEdit = (book) => {
    emits('edit', book)
}

const handleDelete = (bookId) => {
    emits('delete', bookId)
}
</script>