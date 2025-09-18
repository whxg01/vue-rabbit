<template>
    <el-form :model="book" label-width="80px">
        <el-form-item label="书名" prop="title">
            <el-input v-model="book.title"></el-input>
        </el-form-item>
        <el-form-item label="作者" prop="author">
            <el-input v-model="book.author"></el-input>
        </el-form-item>
        <el-form-item label="价格" prop="price">
            <el-input v-model.number="book.price"></el-input>
        </el-form-item>
        <el-form-item>
            <el-button type="primary" @click="handleSubmit">添加图书</el-button>
        </el-form-item>
    </el-form>
</template>

<script setup>
import { defineEmits, ref } from 'vue'

const book = ref({
    title: '',
    author: '',
    price: 0
})

const emits = defineEmits(['add'])

const handleSubmit = () => {
    if (book.value.title && book.value.author && book.value.price > 0) {
        emits('add', { ...book.value })
        book.value.title = ''
        book.value.author = ''
        book.value.price = 0
    } else {
        alert('请填写完整信息')
    }
}
</script>