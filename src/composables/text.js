//通用遍历函数:接受“数组”和“处理逻辑函数”
function processArray(arr, add) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        //核心:调用传入的“处理逻辑函数”，具体做什么由参数决定
        const res = add(arr[i], i, arr)
        //根据处理逻辑的需求，决定是否添加到结果(比如筛选需要判断)
        if (res !== undefined) {
            result.push(res)
        }
    }
    return result
}

//实现数组*2
// const arr2 = processArray([1, 2, 3], (item) => item * 2)

//实现“总和”:甚至可以扩展逻辑
// const sum = processArray([1, 2, 3], (item, index) => {
//     if (index === arr.length - 1) {
//         return arr.reduce((a, b) => a + b, 0)
//     }
// })

const sum = processArray([1, 2, 3], (item, index, arr) => {
    if (index === arr.length - 1) {
        return arr.reduce((a, b) => a + b, 0)
    }
})

// console.log('数组元素*2号的数组为:', arr2)
console.log('数组求和后的sum为:', sum[0])