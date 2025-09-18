<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
    data: Array,
    columns: Array,
    filterKey: String
})

const sortKey = ref('')

//将数组转换成对象
/**
 * data = [
    { name: 'Chuck Norris', power: Infinity, age: 35 },
    { name: 'Bruce Lee', power: 9000, age: 25 },
    { name: 'Jackie Chan', power: 7000, age: 18 },
    { name: 'Jet Li', power: 8000, age: 32 }
    ]

 * @param columns 数组['name', 'power', 'age']
 * 
 * 
 * filterKey  =  input中的内容
 */
const sortOrders = ref(
    props.columns.reduce((o, key) => ((o[key] = 1), o), {})
    //{name:1,power:1,age:1}
)

//筛选出要展示的数组
const filteredData = computed(() => {
    let { data, filterKey } = props
    console.log(data)
    if (filterKey) {
        filterKey = filterKey.toLowerCase()
        data = data.filter((row) => {
            return Object.keys(row).some((key) => {
                return String(row[key]).toLowerCase().indexOf(filterKey) > -1
            })
        })
    }
    const key = sortKey.value
    if (key) {
        const order = sortOrders.value[key]
        data = data.slice().sort((a, b) => {
            a = a[key]
            b = b[key]
            return (a === b ? 0 : a > b ? 1 : -1) * order
        })
    }
    return data
})

/**
 * 
 * @param key  是数组: ['name', 'power', 'age']的元素
 */
function sortBy(key) {
    sortKey.value = key
    sortOrders.value[key] *= -1
    // //{name:1,power:1,age:1}  将其中的属性值变成  -1
}

/**
 * @description:将字符串的首字母变成大写
 * @param str 为数组  ['name', 'power', 'age']的元素
 * @function slice() 方法截取字符串或数组的一部分，返回一个新的字符串或数组
 */

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1)
}
</script>

<template>
    <table v-if="filteredData.length">
        <thead>
            <tr>
                <th v-for="key in columns" @click="sortBy(key)" :class="{ active: sortKey == key }">
                    {{ capitalize(key) }}
                    <span class="arrow" :class="sortOrders[key] > 0 ? 'asc' : 'dsc'">
                    </span>
                </th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="entry in filteredData">
                <td v-for="key in columns">
                    {{ entry[key] }}
                </td>
            </tr>
        </tbody>
    </table>
    <p v-else>No matches found.</p>
</template>

<style>
table {
    border: 2px solid #42b983;
    border-radius: 3px;
    background-color: #fff;
}

th {
    background-color: #42b983;
    color: rgba(255, 255, 255, 0.66);
    cursor: pointer;
    user-select: none;
}

td {
    background-color: #f9f9f9;
}

th,
td {
    min-width: 120px;
    padding: 10px 20px;
}

th.active {
    color: #fff;
}

th.active .arrow {
    opacity: 1;
}

.arrow {
    display: inline-block;
    vertical-align: middle;
    width: 0;
    height: 0;
    margin-left: 5px;
    opacity: 0.66;
}

.arrow.asc {
    border-left: 4px solid transparent;
    border-right: 4px solid transparent;
    border-bottom: 4px solid #fff;
}

.arrow.dsc {
    border-left: 4px solid transparent;
    border-right: 4px solid transparent;
    border-top: 4px solid #fff;
}
</style>