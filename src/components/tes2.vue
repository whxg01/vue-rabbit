<script setup>
import { ref, watchEffect } from 'vue'

const API_URL = `https://api.github.com/repos/vuejs/core/commits?per_page=3&sha=`
const branches = ['main', 'minor']

const currentBranch = ref(branches[0])
const commits = ref([])

watchEffect(async () => {

    //该effect会立即执行，
    //并且会在 currentBranch.value改变是重新运行
    const url = `${API_URL}${currentBranch.value}`
    commits.value = await (await fetch(url)).json()
})

function truncate(v) {
    //找到字符串或数字中，第一次出现\n位置的索引
    const newline = v.indexOf('\n')

    return newline > 0 ? v.slice(0, newline) : v

}

function formatDate(v) {
    return v.replace(/T|Z/g, "")
}

</script>

<template>
    <h1>Latest Vue Core Commits</h1>
    <template v-for="branch in branches">
        <input type="radio" :id="branch" :value="branch" name="branch" v-model="currentBranch">
        <label :for="branch">{{ branch }}</label>
    </template>
    <p>vuejs/core@{{ currentBranch }}</p>
    <ul v-if="commits.length > 0">
        <li v-for="{ html_url, sha, author, commit } in commits" :key="sha">
            <a :href="html_url" target="_blank" class="commit">{{ sha.slice(0, 7) }}</a>
            - <span class="message">{{ truncate(commit.message) }}</span><br>
            by <span class="author">
                <a :href="author.html_url" target="_blank">{{ commit.author.name }}</a>
            </span>
            at <span class="date">{{ formatDate(commit.author.date) }}</span>
        </li>
    </ul>
</template>

<style scoped>
a {
    text-decoration: none;
    color: #42b883;
}

li {
    line-height: 1.5em;
    margin-bottom: 20px;
}

.author,
.date {
    font-weight: bold;
}
</style>