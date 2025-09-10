<script setup>
const props = defineProps({
  title: String,
  initialCount: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['count-changed'])
const count = ref(props.initialCount)

const increment = () => {
  count.value++
  emit('count-changed', count.value)
}

const decrement = () => {
  count.value--
  emit('count-changed', count.value)
}

const reset = () => {
  count.value = 0
  emit('count-changed', count.value)
}
</script>

<template>
  <div class="regular-component">
    <h3>{{ title }}</h3>
    <p>Regular component - renders on server and hydrates on client</p>
    
    <div class="counter">
      <p>Count: {{ count }}</p>
      <button @click="increment">+</button>
      <button @click="decrement">-</button>
      <button @click="reset">Reset</button>
    </div>
  </div>
</template>

<style scoped>
.regular-component {
  border: 1px solid #007bff;
  padding: 20px;
  margin: 10px 0;
  border-radius: 8px;
}

.counter button {
  padding: 8px 16px;
  margin: 0 5px;
  border: 1px solid #007bff;
  background: #007bff;
  color: white;
  border-radius: 4px;
  cursor: pointer;
}

.counter button:hover {
  background: #0056b3;
}

h3 {
  margin-top: 0;
  color: #333;
}
</style>