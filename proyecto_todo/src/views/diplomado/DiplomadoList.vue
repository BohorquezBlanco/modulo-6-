<script setup>
import BaseModal from '@/components/BaseModal.vue';
import { ref, onMounted, computed } from 'vue';
import api from '@/services/api';
import DiplomadoNew from './DiplomadoNew.vue';
import DiplomadoEdit from './DiplomadoEdit.vue';
import ModuloNew from '@/views/modulo/ModuloNew.vue';
import ModuloEdit from '@/views/modulo/ModuloEdit.vue';


// ==========================
// FILTROS
// ==========================
const search = ref('');
const fechaFiltro = ref('');

// ==========================
// DATOS
// ==========================
const items = ref([]);
const itemsBackup = ref([]);

// ==========================
// MODALES
// ==========================
const newModal = ref(false);
const editModal = ref(false);
const moduloModal = ref(false);
const editModuloModal = ref(false);

// ==========================
// SELECCIÓN
// ==========================
const itemSelected = ref(null);
const moduloSeleccionado = ref(null);
const diplomadoSeleccionado = ref(null);

// ==========================
// ACORDEÓN
// ==========================
const expanded = ref(null);
const modulosMap = ref({});

// ==========================
// CARGAR DIPLOMADOS
// ==========================
const load = async () => {
    const res = await api.get("/diplomados");
    items.value = res.data;
    itemsBackup.value = res.data;
};

// ==========================
// FILTRO SIMPLE (texto + fecha) porfa juanito que valga como filtro no se que mas filtrar :c
// ==========================
const filteredItems = computed(() => {
    return itemsBackup.value.filter(item => {

        const texto = search.value.toLowerCase();

        const matchText =
            item.nombre.toLowerCase().includes(texto) ||
            item.descripcion.toLowerCase().includes(texto);

        const matchDate =
            !fechaFiltro.value || item.fechaInicio === fechaFiltro.value;

        return matchText && matchDate;
    });
});

// ==========================
// ACCIONES CRUD
// ==========================
const showEditModal = (item) => {
    itemSelected.value = { ...item };
    editModal.value = true;
};

const deleteItem = async (item) => {
    if (confirm("¿Eliminar diplomado?")) {
        await api.delete(`/diplomados/${item.id}`);
        load();
    }
};

const onNew = () => {
    newModal.value = false;
    load();
};

const onEdit = () => {
    editModal.value = false;
    load();
};

// ==========================
// MODULOS
// ==========================
const toggleModulos = async (item) => {

    if (expanded.value === item.id) {
        expanded.value = null;
        return;
    }

    expanded.value = item.id;

    if (!modulosMap.value[item.id]) {
        const res = await api.get(`/modulos?diplomadoId=${item.id}`);
        modulosMap.value[item.id] = res.data;
    }
};

const openModuloModal = (item) => {
    diplomadoSeleccionado.value = item;
    moduloModal.value = true;
};

const openEditModulo = (modulo) => {
    moduloSeleccionado.value = { ...modulo };
    editModuloModal.value = true;
};

const deleteModulo = async (modulo, diplomadoId) => {
    if (confirm("¿Eliminar módulo?")) {
        await api.delete(`/modulos/${modulo.id}`);

        const res = await api.get(`/modulos?diplomadoId=${diplomadoId}`);
        modulosMap.value[diplomadoId] = res.data;
    }
};

// ==========================
// EVENTOS MODULOS
// ==========================
const onModuloCreated = async () => {
    moduloModal.value = false;

    if (expanded.value) {
        const res = await api.get(`/modulos?diplomadoId=${expanded.value}`);
        modulosMap.value[expanded.value] = res.data;
    }
};

const onModuloEdited = async () => {
    editModuloModal.value = false;

    if (expanded.value) {
        const res = await api.get(`/modulos?diplomadoId=${expanded.value}`);
        modulosMap.value[expanded.value] = res.data;
    }
};

// ==========================
// INIT
// ==========================
onMounted(load);
</script>

<template>

<!-- ===================== MODALES ===================== -->

<BaseModal v-model="newModal">
    <h4>Nuevo Diplomado</h4>
    <DiplomadoNew @onSave="onNew" />
</BaseModal>

<BaseModal v-model="editModal">
    <h4>Editar Diplomado</h4>
    <DiplomadoEdit :item="itemSelected" @onSave="onEdit" />
</BaseModal>

<BaseModal v-model="moduloModal">
    <h4>Agregar Módulo</h4>
    <ModuloNew
        :diplomadoId="diplomadoSeleccionado?.id"
        @onSave="onModuloCreated"
    />
</BaseModal>

<BaseModal v-model="editModuloModal">
    <h4>Editar Módulo</h4>
    <ModuloEdit
        :item="moduloSeleccionado"
        @onSave="onModuloEdited"
    />
</BaseModal>

<!-- ===================== HEADER ===================== -->

<div>
    <h3>Lista de Diplomados</h3>

    <!-- FILTROS -->
    <div class="filters">

        <input
            v-model="search"
            class="form-control"
            placeholder="Buscar diplomado..."
        />

        <input
            type="date"
            v-model="fechaFiltro"
            class="form-control"
        />

    </div>

    <button @click="newModal = true" class="btn btn-primary btn-sm">
        Agregar Diplomado
    </button>
</div>

<br>

<!-- ===================== TABLA ===================== -->

<table class="table">

    <thead>
        <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Fecha Inicio</th>
            <th>Acciones</th>
        </tr>
    </thead>

    <tbody>

        <template v-for="item in filteredItems" :key="item.id">

            <!-- FILA -->
            <tr>
                <td>{{ item.id }}</td>
                <td>{{ item.nombre }}</td>
                <td>{{ item.descripcion }}</td>
                <td>{{ item.fechaInicio }}</td>

                <td>
                    <button class="btn btn-primary btn-sm" @click="showEditModal(item)">
                        Editar Diplomado
                    </button>

                    <button class="btn btn-danger btn-sm" @click="deleteItem(item)">
                        Eliminar Diplomado
                    </button>

                    <button class="btn btn-secondary btn-sm" @click="toggleModulos(item)">
                        Ver Módulos para Editar y Agregar
                    </button>
                </td>
            </tr>

            <!-- ACORDEÓN -->
            <tr v-if="expanded === item.id">
                <td colspan="5">

                    <div class="accordion-box">

                        <div class="accordion-header">
                            <strong>
                                Módulos ({{ modulosMap[item.id]?.length || 0 }})
                            </strong>

                            <button class="btn btn-success btn-sm" @click="openModuloModal(item)">
                                + Agregar
                            </button>
                        </div>

                        <hr>

                        <div v-if="modulosMap[item.id]?.length">
                            <div
                                class="modulo-row"
                                v-for="m in modulosMap[item.id]"
                                :key="m.id"
                            >
                                <div>{{ m.nombre }}</div>

                                <div>
                                    <button class="btn btn-primary btn-sm" @click="openEditModulo(m)">
                                        Editar
                                    </button>

                                    <button class="btn btn-danger btn-sm" @click="deleteModulo(m, item.id)">
                                        Eliminar
                                    </button>
                                </div>
                            </div>
                        </div>

                        <p v-else>No hay módulos</p>

                    </div>

                </td>
            </tr>

        </template>

    </tbody>
</table>

</template>

<style scoped>

.filters {
    display: flex;
    gap: 10px;
    margin-bottom: 15px;
}

.filters input {
    width: 250px;
}

.table {
    background: white;
    border-radius: 10px;
}

.accordion-box {
    background: #f8f9fa;
    padding: 15px;
    border-radius: 10px;
}

.accordion-header {
    display: flex;
    justify-content: space-between;
}

.modulo-row {
    display: flex;
    justify-content: space-between;
    padding: 6px;
    border-left: 3px solid #ddd;
}
</style>