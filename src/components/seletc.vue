<script setup lang="ts">
import { ref } from 'vue';
const text = ref('Javascript')
const select = ref(null)

// function changOption() {
//     console.log(select.value.value)
//     text.value = select.value.value
// }

</script>

<template>
    <select name="" id="" v-model="text">
        <option>Javascript</option>
        <option>Web</option>
        <option>Java</option>
        <option>C++</option>
        <option>汇编语言</option>
        <option>C语言</option>
        <option>Python</option>
    </select>
    <p>选中的内容为:{{ text }}</p>
</template>
<style scoped>
option {
    padding: 1em 2em;
    font-size: 1rem;
}

select {
    padding: 0.5em 1em;
    outline-color: rgb(116, 232, 232);
}
</style>