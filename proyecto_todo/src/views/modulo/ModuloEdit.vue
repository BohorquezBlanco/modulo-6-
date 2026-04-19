<script setup>
import api from '@/services/api.js'

const props = defineProps({
    item: Object
});

const emit = defineEmits(['onSave']);

const save = async () => {

    const res = await api.patch(`/modulos/${props.item.id}`, {
        nombre: props.item.nombre
    });

    emit('onSave', res.data);
};


</script>

<template>

<form @submit.prevent="save">

    <label class="form-label">Nombre del Módulo</label>
    <input 
        v-model="item.nombre" 
        type="text" 
        class="form-control" 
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