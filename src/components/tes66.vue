<!--
该示例创建了一个可复用网格组件，并结合外部数据使用它。
-->

<script setup>
import table22 from './table22.vue'
import { ref } from 'vue'

const searchQuery = ref('')
const gridColumns = ['name', 'power', 'age']
const gridData = [
    { name: 'Chuck Norris', power: Infinity, age: 35 },
    { name: 'Bruce Lee', power: 9000, age: 25 },
    { name: 'Jackie Chan', power: 7000, age: 18 },
    { name: 'Jet Li', power: 8000, age: 32 }
]
</script>

<template>
    <form id="search">
        Search <input name="query" v-model="searchQuery">
    </form>
    <table22 :data="gridData" :columns="gridColumns" :filter-key="searchQuery">
    </table22>
</template>