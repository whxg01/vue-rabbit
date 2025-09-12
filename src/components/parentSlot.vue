<script setup>
import NameSlot from './NameSlot.vue';

</script>
<template>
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
                    <button>确认</button>
                    <button>取消</button>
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

.container button,
input {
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
</style>