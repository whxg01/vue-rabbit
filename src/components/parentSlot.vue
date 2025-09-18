<script setup>
import NameSlot from './NameSlot.vue';

</script>
<template>
    <div class="calendar">
        <el-calendar></el-calendar>
    </div>

    <NameSlot>
        <template v-slot:header>
            <div class="container">
                <div class="flex">
                    <label for="">姓名</label>
                    <input type="text">
                </div>
                <div class="flex">
                    <label for="">密码</label>
                    <input type="password">
                </div>
                <div class="flex">
                    <el-button type="danger" size="large">确认</el-button>
                    <el-button type="success" size="large">取消</el-button>
                </div>
            </div>
        </template>
        <template v-slot:main>
            <h2>你好，我是内容区域</h2>
        </template>
        <template v-slot:footer>
            <p>我是页尾，你好!</p>
        </template>
    </NameSlot>
</template>

<style>
.container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 15px;
    width: 400px;
    height: 250px;
    padding: 1.5em;
    box-shadow: 1px 1px 5px 2px #888;
    margin: 0 auto;
}

.container input {
    padding: 0.5em 1em;
}

.flex {
    display: flex;
    align-items: center;
    gap: 1em;
}

input:focus {
    outline-color: rgb(2, 163, 163);
}

button {
    padding: 0.5em 2em;
}

.calendar {
    width: 500px;
    height: 300px;
}
</style>