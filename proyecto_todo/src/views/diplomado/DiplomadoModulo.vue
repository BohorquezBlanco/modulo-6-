<script setup>
import { ref, onMounted } from 'vue';
import api from '@/services/api';

const items = ref([]);

const props = defineProps({
    id: String
});

// 🔥 Cargar módulos del diplomado
const load = async () => {
    const res = await api.get(`/modulos?diplomadoId=${props.id}`);
    items.value = res.data;
};

onMounted(load);
</script>

<template>
<div>
    <h3>Módulos del Diplomado</h3>
</div>

<br>

<div>
    <table class="table">
        <thead>
            <tr>
                <th>ID</th>
                <th>Nombre del Módulo</th>
                <th>Diplomado ID</th>
            </tr>
        </thead>

        <tbody>
            <tr v-for="item in items" :key="item.id">
                <td>{{ item.id }}</td>
                <td>{{ item.nombre }}</td>
                <td>{{ item.diplomadoId }}</td>
            </tr>
        </tbody>
    </table>
</div>
</template>

<style>
</style>