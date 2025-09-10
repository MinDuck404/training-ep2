<script setup>
// Server-only data - this will only be available during SSR
const serverInfo = {
  timestamp: new Date().toISOString(),
  renderTime: 'Server-side rendered',
  environment: 'Production',
  version: '1.0.0'
}

const seoData = {
  title: 'SEO Optimized Content',
  description: 'This content is rendered on server for better SEO',
  keywords: ['Nuxt.js', 'SSR', 'SEO', 'Server-side']
}
</script>

<template>
  <div>
    <h3>Server-Only Component</h3>
    <p>This component only renders on the server - perfect for SEO content</p>
    
    <div>
      <h4>Server Information</h4>
      <p><strong>Rendered at:</strong> {{ serverInfo.timestamp }}</p>
      <p><strong>Render type:</strong> {{ serverInfo.renderTime }}</p>
      <p><strong>Environment:</strong> {{ serverInfo.environment }}</p>
      <p><strong>Version:</strong> {{ serverInfo.version }}</p>
    </div>
    
    <div>
      <h4>SEO Content</h4>
      <p><strong>Title:</strong> {{ seoData.title }}</p>
      <p><strong>Description:</strong> {{ seoData.description }}</p>
      <p><strong>Keywords:</strong> {{ seoData.keywords.join(', ') }}</p>
    </div>
    
    <div>
      <h4>Analytics Data</h4>
      <p>This component is perfect for server-side analytics and tracking</p>
      <p>No JavaScript will be sent to the client for this component</p>
    </div>
  </div>
</template>

<style scoped>
div {
  border: 1px solid #28a745;
  padding: 20px;
  margin: 10px 0;
  border-radius: 8px;
  background: #f8fff9;
}

h3 {
  margin-top: 0;
  color: #28a745;
}

h4 {
  color: #333;
  margin-bottom: 10px;
}

p {
  margin: 5px 0;
}
</style>
