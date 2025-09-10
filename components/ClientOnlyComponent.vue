<script setup>
const browserInfo = ref({})
const currentTime = ref('')

onMounted(() => {
  browserInfo.value = {
    userAgent: navigator.userAgent,
    language: navigator.language,
    platform: navigator.platform,
    cookieEnabled: navigator.cookieEnabled,
    onLine: navigator.onLine
  }
  
  updateTime()
  setInterval(updateTime, 1000)
})

const updateTime = () => {
  currentTime.value = new Date().toLocaleTimeString()
}
</script>

<template>
  <div>
    <h3>Client-Only Component</h3>
    <p>This component only renders in the browser</p>
    
    <div>
      <h4>Current Time</h4>
      <p>{{ currentTime }}</p>
    </div>
    
    <div>
      <h4>Browser Information</h4>
      <p><strong>Language:</strong> {{ browserInfo.language }}</p>
      <p><strong>Platform:</strong> {{ browserInfo.platform }}</p>
      <p><strong>Online:</strong> {{ browserInfo.onLine ? 'Yes' : 'No' }}</p>
      <p><strong>Cookies:</strong> {{ browserInfo.cookieEnabled ? 'Enabled' : 'Disabled' }}</p>
    </div>
  </div>
</template>

<style scoped>
div {
  border: 1px solid #17a2b8;
  padding: 20px;
  margin: 10px 0;
  border-radius: 8px;
  background: #f0f9ff;
}

h3 {
  margin-top: 0;
  color: #17a2b8;
}

h4 {
  color: #333;
}

p {
  margin: 5px 0;
}
</style>
