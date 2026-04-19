<script setup>
import BaseModal from '@/components/BaseModal.vue';
import { ref, onMounted } from 'vue';
import api from '@/services/api';
import ModuloNew from './ModuloNew.vue';
import ModuloEdit from './ModuloEdit.vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const diplomadoId = route.params.id;

const newModal = ref(false);
const editModal = ref(false);

const items = ref([]);
const itemSelected = ref(null);

//  cargar módulos del diplomado
const load = async () => {
    const res = await api.get(`/modulos?diplomadoId=${diplomadoId}`);
    items.value = res.data;
};

const showEditModal = (item) => {
    itemSelected.value = { ...item };
    editModal.value = true;
};

const onNew = () => {
    newModal.value = false;
    load();
};

const onEdit = () => {
    editModal.value = false;
    load();
};

const deleteItem = async (item) => {
    if (confirm("¿Eliminar módulo?")) {
        await api.delete(`/modulos/${item.id}`);
        load();
    }
};

onMounted(load);
</script>

<template>

<BaseModal v-model="newModal">
    <h4>Nuevo Módulo</h4>
    <ModuloNew 
        :diplomadoId="Number(diplomadoId)" 
        @onSave="onNew"
    />
</BaseModal>

<BaseModal v-model="editModal">
    <h4>Editar Módulo</h4>
    <ModuloEdit 
        :item="itemSelected"
        @onSave="onEdit"
    />
</BaseModal>

<div>
    <h3>Lista de Módulos</h3>
    <button @click="newModal = true" class="btn btn-primary btn-sm">
        Nuevo
    </button>
</div>

<br>

<div>
    <table class="table">
        <thead>
            <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Diplomado ID</th>
                <th>Acciones</th>
            </tr>
        </thead>

        <tbody>
            <tr v-for="item in items" :key="item.id">
                <td>{{ item.id }}</td>
                <td>{{ item.nombre }}</td>
                <td>{{ item.diplomadoId }}</td>
                <td>
                    <button class="btn btn-primary btn-sm" @click="showEditModal(item)">
                        Editar
                    </button>

                    <button class="btn btn-danger btn-sm" @click="deleteItem(item)">
                        Eliminar
                    </button>
                </td>
            </tr>
        </tbody>
    </table>
</div>

</template>

<style scoped>
button {
    margin-right: 10px;
}
</style>