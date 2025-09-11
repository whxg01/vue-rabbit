<script setup>
import { ref } from 'vue';
const input1 = ref('hello world')
</script>

<template>
    <p>输入框的内容是:{{ input1 }}</p>
    <input type="text" v-model="input1">
</template>