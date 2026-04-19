<script setup>
import api from '@/services/api.js'

const props = defineProps({
    item: Object
});

const emit = defineEmits(['onSave']);

const save = async () => {
    console.log("Editando diplomado:", props.item);

    const res = await api.patch(`/diplomados/${props.item.id}`, {
        nombre: props.item.nombre,
        descripcion: props.item.descripcion,
        fechaInicio: props.item.fechaInicio,

    });

    emit('onSave', res.data);
};
</script>

<template>
<form @submit.prevent="save">

    <label class="form-label">Nombre</label>
    <input 
        v-model="item.nombre" 
        class="form-control" 
        type="text" 
        placeholder="Nombre del diplomado" 
        required
    >

    <label class="form-label">Descripción</label>
    <input 
        v-model="item.descripcion" 
        class="form-control" 
        type="text" 
        placeholder="Descripción" 
        required
    >

    <label class="form-label">Fecha Inicio</label>
    <input 
        v-model="item.fechaInicio" 
        class="form-control" 
        type="date" 
        placeholder="Descripción" 
        required
    >

    <div class="actions">
        <button type="submit" class="btn btn-primary btn-sm">
            Guardar
        </button>
    </div>

</form>
</template>

<style>
.actions {
    margin: 20px 0;
}
</style>