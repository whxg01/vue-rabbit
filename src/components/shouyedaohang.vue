<template>
    <ul>
        <li v-for="value in source">
            <RouterLink activeClass="active" class="format" :to="{ name: value.name, params: { id: value.id } }"
                :key="value.id">{{ value.name
                }}
            </RouterLink>
        </li>
    </ul>
</template>

<script setup>
const source = [
    { name: "首页", age: 35, id: 10001 },
    { name: "水果", age: 35, id: 10002 },
    { name: "蔬菜", age: 35, id: 10003 },
    { name: "粮油", age: 35, id: 10004 },
    { name: "生鲜", age: 35, id: 10005 },
    { name: "冻品", age: 35, id: 10006 },
]
</script>

<style scoped>
* {
    padding: 0;
    margin: 0;
}

ul {
    list-style: none;
    display: flex;
    gap: 1em;
    text-decoration: none;
    padding: 0;
}

li {
    color: #888;
    text-decoration: none;

}

.format {
    text-decoration: none;
    color: #888;
}

.active {
    color: red;
    border-bottom: 1px solid #000;
}
</style>
