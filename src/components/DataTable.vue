<template>
    <div class="bg-white rounded-lg shadow-md overflow-hidden">
        <!-- 表格头部：标题和搜索框 -->
        <div class="p-4 border-b flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 class="text-xl font-semibold text-gray-800">{{ title }}</h2>

            <div class="w-full sm:w-auto flex gap-2">
                <div class="relative">
                    <input v-model="searchQuery" type="text" placeholder="搜索..."
                        class="pl-9 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all">
                    <svg class="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none"
                        stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                </div>

                <slot name="actions"></slot>
            </div>
        </div>

        <!-- 表格容器 -->
        <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                    <tr>
                        <th v-for="column in columns" :key="column.key"
                            class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                            @click="handleSort(column.key)">
                            <div class="flex items-center gap-1">
                                <span>{{ column.label }}</span>
                                <svg v-if="sortBy === column.key" class="w-4 h-4" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M19 9l-7 7-7-7" v-if="sortOrder === 'asc'"></path>
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M5 15l7-7 7 7" v-if="sortOrder === 'desc'"></path>
                                </svg>
                            </div>
                        </th>
                        <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                            操作
                        </th>
                    </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                    <template v-if="filteredData.length > 0">
                        <tr v-for="(row, index) in paginatedData" :key="row[primaryKey] || index"
                            class="hover:bg-gray-50 transition-colors">
                            <td v-for="column in columns" :key="column.key"
                                class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                <template v-if="column.slot">
                                    <slot :name="column.slot" :row="row" :index="index"></slot>
                                </template>
                                <template v-else>
                                    {{ row[column.key] }}
                                </template>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <div class="flex justify-end gap-2">
                                    <button @click="handleEdit(row)"
                                        class="text-blue-600 hover:text-blue-900 transition-colors">
                                        编辑
                                    </button>
                                    <button @click="handleDelete(row)"
                                        class="text-red-600 hover:text-red-900 transition-colors">
                                        删除
                                    </button>
                                    <slot name="row-actions" :row="row"></slot>
                                </div>
                            </td>
                        </tr>
                    </template>
                    <template v-else>
                        <tr>
                            <td :colspan="columns.length + 1" class="px-6 py-10 text-center text-sm text-gray-500">
                                没有找到匹配的数据
                            </td>
                        </tr>
                    </template>
                </tbody>
            </table>
        </div>

        <!-- 分页 -->
        <div class="px-6 py-4 bg-gray-50 border-t flex flex-col sm:flex-row justify-between items-center gap-4">
            <div class="text-sm text-gray-500">
                显示 {{ paginatedData.length > 0 ? (currentPage - 1) * pageSize + 1 : 0 }} 到 {{ Math.min(currentPage *
                    pageSize,
                    filteredData.length) }} 条，共 {{ filteredData.length }} 条
            </div>

            <div class="flex items-center gap-2">
                <button @click="currentPage = 1" :disabled="currentPage === 1"
                    class="px-3 py-1 border rounded disabled:opacity-50 disabled:cursor-not-allowed">
                    首页
                </button>
                <button @click="currentPage--" :disabled="currentPage === 1"
                    class="px-3 py-1 border rounded disabled:opacity-50 disabled:cursor-not-allowed">
                    上一页
                </button>

                <span class="px-3 py-1">
                    {{ currentPage }} / {{ totalPages }}
                </span>

                <button @click="currentPage++" :disabled="currentPage === totalPages"
                    class="px-3 py-1 border rounded disabled:opacity-50 disabled:cursor-not-allowed">
                    下一页
                </button>
                <button @click="currentPage = totalPages" :disabled="currentPage === totalPages || totalPages === 0"
                    class="px-3 py-1 border rounded disabled:opacity-50 disabled:cursor-not-allowed">
                    末页
                </button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';

interface Column {
    key: string;
    label: string;
    slot?: string;
}

interface Props {
    data: any[];
    columns: Column[];
    title: string;
    primaryKey?: string;
    pageSize?: number;
}

const props = withDefaults(defineProps<Props>(), {
    primaryKey: 'id',
    pageSize: 10
});

const emit = defineEmits<{
    (e: 'edit', row: any): void;
    (e: 'delete', row: any): void;
}>();

// 搜索和排序状态
const searchQuery = ref('');
const sortBy = ref<string | null>(null);
const sortOrder = ref<'asc' | 'desc'>('asc');

// 分页状态
const currentPage = ref(1);

// 处理排序
const handleSort = (key: string) => {
    if (sortBy.value === key) {
        sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc';
    } else {
        sortBy.value = key;
        sortOrder.value = 'asc';
    }
};

// 处理编辑
const handleEdit = (row: any) => {
    emit('edit', row);
};

// 处理删除
const handleDelete = (row: any) => {
    emit('delete', row);
};

// 过滤数据
const filteredData = computed(() => {
    return props.data.filter(row => {
        if (!searchQuery.value) return true;

        const query = searchQuery.value.toLowerCase();
        return props.columns.some(column => {
            const value = row[column.key]?.toString().toLowerCase() || '';
            return value.includes(query);
        });
    });
});

// 排序数据
const sortedData = computed(() => {
    if (!sortBy.value) return filteredData.value;

    return [...filteredData.value].sort((a, b) => {
        const valueA = a[sortBy.value!];
        const valueB = b[sortBy.value!];

        // 处理不同类型的排序
        if (typeof valueA === 'number' && typeof valueB === 'number') {
            return sortOrder.value === 'asc' ? valueA - valueB : valueB - valueA;
        }

        const strA = String(valueA).toLowerCase();
        const strB = String(valueB).toLowerCase();

        if (strA < strB) return sortOrder.value === 'asc' ? -1 : 1;
        if (strA > strB) return sortOrder.value === 'asc' ? 1 : -1;
        return 0;
    });
});

// 分页数据
const paginatedData = computed(() => {
    const startIndex = (currentPage.value - 1) * props.pageSize;
    return sortedData.value.slice(startIndex, startIndex + props.pageSize);
});

// 总页数
const totalPages = computed(() => {
    return Math.ceil(filteredData.value.length / props.pageSize);
});

// 当筛选条件变化时重置到第一页
watch(filteredData, () => {
    currentPage.value = 1;
});
</script>
