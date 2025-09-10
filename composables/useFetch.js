import { ref, watchEffect, toValue } from "vue";

export function useFetch(url) {
    const data = ref(null)
    const error = ref(null)

    watchEffect(async () => {
        data.value = null
        error.value = null
        const urlValue = url.value
        console.log(url)
        try {
            await timeout()
            const res = await fetch(urlValue)
            res.json().then((item) => {
                data.value = item
            })


        } catch (e) {
            error.value = e
        }
    })
    return { data, error }
}

function timeout() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.3) {
                resolve()
            } else {
                reject(new Error('Random Error'))
            }
        }, 300)
    })
}