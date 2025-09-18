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
            <el-button type="primary" @click="handleSave">保存修改</el-button>
        </el-form-item>
    </el-form>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
    book: {
        type: Object,
        required: true
    }
})

const emits = defineEmits(['save'])

const handleSave = () => {
    emits('save', { ...props.book })
}
</script>
