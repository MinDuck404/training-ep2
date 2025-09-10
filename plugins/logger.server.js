// Plugin để log thông tin (server-side only)
export default defineNuxtPlugin(() => {
  const logger = {
    info: (message) => {
      console.log(`[INFO] ${new Date().toISOString()}: ${message}`)
    },
    error: (message) => {
      console.error(`[ERROR] ${new Date().toISOString()}: ${message}`)
    },
    warn: (message) => {
      console.warn(`[WARN] ${new Date().toISOString()}: ${message}`)
    }
  }

  // Log khi plugin được khởi tạo
  logger.info('Logger plugin initialized on server')

  return {
    provide: {
      logger
    }
  }
})
