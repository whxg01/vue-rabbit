<script setup>
import { ref } from 'vue'

const person = { name: '张响', gender: '男', age: 35, address: '湖北省黄冈市浠水县' }
const ordId = ref(1)
let i = 1
const gender = ref('')
const data = ref([
    { name: "张响", gender: gender.value, age: 35, address: '湖北省黄冈市浠水县' },
    { name: "张成", gender: gender.value, age: 32, address: '湖北省黄冈市浠水县' },
    { name: "徐亚宝", gender: gender.value, age: 35, address: '湖北省黄冈市浠水县' },
    { name: "徐亚财".value, gender: '男', age: 31, address: '湖北省黄冈市浠水县' },
    { name: gender.value, gender: '男', age: 30, address: '湖北省黄冈市浠水县' },
    { name: gender.value, gender: '男', age: 34, address: '湖北省黄冈市浠水县' },
    { name: gender.value, gender: '男', age: 30, address: '湖北省黄冈市浠水县' },
    { name: gender.value, gender: '男', age: 35, address: '湖北省黄冈市浠水县' },
])
const columnsName = Object.keys(person)


/**
 * @description 将字符串的首字符变成大写
 */
function daxie(str) {
    return str.charAt().toUpperCase() + str.slice(1)
}

/**
 * @describe  对数组进行排序
 */
function paixu(key) {
    i = i * (-1)
    data.value = data.value.sort((a, b) => {
        a = a[key]
        b = b[key]
        return (a === b ? 0 : a > b ? 1 : -1) * i
    })
}
</script>

<template>
    <table>
        <thead>
            <tr>
                <th v-for="key in columnsName" @click="paixu(key)">{{ daxie(key) }}</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="item in data">
                <td v-for="key in columnsName">
                    <input type="text" :value="item[key]">
                </td>
            </tr>
        </tbody>
    </table>
</template>

<style></style>