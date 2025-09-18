<script setup>
import { reactive, ref, toRefs } from 'vue';

const obj = reactive({ name: '张箱', age: 35 })

const { name, age } = toRefs(obj)
console.log(name)

//怎样判断解构后的变量，是否还保持响应性了?
/**
 * 1、改变对象的属性值，观察DOM会不会自动更新
 * 
 */
function changName() {
    name.value = '李四'
    console.log(obj)
}
</script>

<!-- //判断结构后的变量时候还有响应性 -->
<template>
    <p>hello</p>
    <button @click="changName">{{ obj.name }}</button>
</template>