---
title: "Composables trong Vue 3"
date: 2025-09-01
author: "Yano"
---

# Composables trong Vue 3

Composables là một pattern mạnh mẽ trong Vue 3 Composition API để tái sử dụng logic.

## Composables là gì?

Composables là các functions sử dụng Composition API để đóng gói và tái sử dụng stateful logic.

## Ví dụ useCounter

```js
import { ref } from 'vue'

export function useCounter(initialValue = 0) {
  const count = ref(initialValue)
  
  const increment = () => count.value++
  const decrement = () => count.value--
  const reset = () => count.value = initialValue
  
  return { count, increment, decrement, reset }
}
```

## Lợi ích của Composables

- **Tái sử dụng**: Logic có thể dùng ở nhiều components
- **Tách biệt**: Separtion of concerns tốt hơn
- **Testing**: Dễ test hơn
- **TypeScript**: Hỗ trợ types tốt

## Kết luận

Composables giúp code Vue 3 clean và maintainable hơn!
