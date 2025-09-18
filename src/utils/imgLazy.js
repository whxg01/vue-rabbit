import { useIntersectionObserver } from '@vueuse/core'
export const imgLazy = function () {
    return {
        mounted(el, binding) {
            //el:指令绑定的那个元素
            //binding:binding.value
            useIntersectionObserver(el, ([entry], observer) => {
                if (entry.isIntersecting) {
                    //如果图像出现在了视口中，执行以下操作
                    console.log('元素进入了视口')
                    el.src = '/src/fruit3.png'
                    console.log(el.src)
                } else {
                    console.log("元素离开视口了")
                    el.src = '/src/fruit.png'
                    console.log(el.src)
                }
            })
        }
    }
}
