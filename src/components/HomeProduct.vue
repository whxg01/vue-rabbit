<script setup>
import { useRoute } from 'vue-router';
console.log(useRoute().fullPath)
</script>

<template>
    <div class="title">
        <h1>新鲜好物</h1>
        <span>新鲜出炉 品质保障</span>
    </div>

    <ul>
        <li><img src="../img/菠萝蜜-红肉白底图.jpg" alt=""></li>
        <li><img src="../img/Misso 蓝莓.jpg" alt=""></li>
        <li><img src="../img/春见粑粑柑.jpg" alt=""></li>
        <li><img src="../img/D197猫山王.jpg" alt=""></li>
        <li><img src="../img/菠萝蜜-红肉白底图.jpg" alt=""></li>
        <li><img src="../img/Misso 蓝莓.jpg" alt=""></li>
        <li><img src="../img/春见粑粑柑.jpg" alt=""></li>
        <li><img src="../img/D197猫山王.jpg" alt=""></li>
        <li><img src="../img/D197猫山王.jpg" alt=""></li>
        <li><img src="../img/菠萝蜜-红肉白底图.jpg" alt=""></li>
        <li><img src="../img/Misso 蓝莓.jpg" alt=""></li>
        <li><img src="../img/春见粑粑柑.jpg" alt=""></li>
        <li><img src="../img/D197猫山王.jpg" alt=""></li>
    </ul>
</template>

<style scoped>
* {
    padding: 0;
    margin: 0;
    box-sizing: border-box;
}

.title {
    display: flex;
    align-items: end;
    gap: 1em;
}

ul {
    list-style: none;
    display: flex;
    padding: 0;
    flex-wrap: wrap;
    gap: 3em;
}

li {
    /* position: relative; */
    /* width: 23%; */
    background-color: aliceblue;
    box-shadow: 1px 1px 5px 3px #d4d3d3;
    transition: transform 2s ease;
    overflow: hidden;
    flex: 1 1 22%;
}

li:hover img {
    transform: scale(1.1)
}

img {
    width: 100%;
    height: auto;
}
</style>