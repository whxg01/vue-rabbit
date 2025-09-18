<template>
    <input type="checkbox" id="jack" value="Jack" ref="input1" @change="Change(input1)">
    <label for="jack">Jack</label>
    <input type="checkbox" id="john" value="John" ref="input2" @change="Change(input2)">
    <label for="john">John</label>
    <input type="checkbox" id="mike" value="Mike" ref="input3" @change="Change(input3)">
    <label for="mike">Mike</label>
    <p>选中的内容为:{{ checkNames }}</p>
</template>

<script setup>
import { ref } from 'vue';
const input1 = ref(null)
const input2 = ref(null)
const input3 = ref(null)

const checkNames = ref([])

function Change(num) {
    //如果单选框杯选中时，将对应单选框的值，放入数组中
    /**
     * 1、先判断input是否被选中
     * 2、如果被选中了，再判断checkNames是否包含 input.value
     * 3、如果checkNames中不包含Jack,就将input.value放入数组中
     * 4、如果包含Jack，不做任何操作
     * 
     * 5、如果input没有被选中
     * 6、先判断checkName中是否Jack,如果包含，就把Jack踢出
     * 7、如果不包含就不做任何操作
     */
    if (num.checked === true) {
        //怎么判断checkNames是否包含Jack
        if (checkNames.value.length < 1) {
            checkNames.value.push(num.value)
        } else {
            for (let i = 0; i < checkNames.value.length; i++) {
                if (checkNames.value[i] !== num.value) {
                    checkNames.value.push(num.value)
                    break
                }
            }
        }
    } else {
        if (checkNames.value.length < 1) {
            checkNames.value.splice(0, 1)
        } else {
            for (let i = 0; i < checkNames.value.length; i++) {
                if (checkNames.value[i] === num.value) {
                    checkNames.value.splice(i, 1)
                }
            }
        }


    }
    // console.log(checkNames.value)
}

</script>