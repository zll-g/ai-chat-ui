import { generateId } from '@/utils/helpers'

// 模拟响应数据
const mockResponses: Record<string, string> = {
    default: `你好！我是 AI 智能助手，很高兴为你服务。

我可以帮助你：
- 回答各种问题
- 编写和解释代码
- 分析数据和文档
- 翻译和写作

请问有什么可以帮助你的？`,

    code: `好的，这是一个 Vue 3 组件示例：

\`\`\`vue
<template>
  <div class="counter">
    <h2>计数器: {{ count }}</h2>
    <button @click="increment">增加</button>
    <button @click="decrement">减少</button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)

function increment() {
  count.value++
}

function decrement() {
  count.value--
}
</script>

<style scoped>
.counter {
  padding: 20px;
  text-align: center;
}

button {
  margin: 0 8px;
  padding: 8px 16px;
}
</style>
\`\`\`

这个组件展示了 Vue 3 的几个核心特性：
1. **Composition API**: 使用 \`<script setup>\` 语法
2. **响应式数据**: 使用 \`ref\` 创建响应式变量
3. **事件处理**: 使用 \`@click\` 绑定事件
4. **样式隔离**: 使用 \`scoped\` 样式`,

    ml: `**机器学习（Machine Learning）** 是人工智能的一个分支，它使计算机系统能够从数据中学习并改进，而无需进行明确的编程。

## 主要类型

### 1. 监督学习
- 使用带标签的数据进行训练
- 例如：分类、回归

### 2. 无监督学习
- 使用无标签的数据
- 例如：聚类、降维

### 3. 强化学习
- 通过与环境交互学习
- 例如：游戏AI、机器人控制

## 常见应用

| 领域 | 应用示例 |
|------|----------|
| 图像识别 | 人脸识别、医学影像 |
| 自然语言处理 | 翻译、聊天机器人 |
| 推荐系统 | 购物推荐、内容推荐 |

> 💡 机器学习正在改变我们生活的方方面面！`,

    email: `好的，这是一封商务邮件模板：

---

**主题：关于项目合作事宜**

尊敬的 [收件人姓名]：

您好！

感谢您抽出宝贵时间与我们进行沟通。关于我们之前讨论的项目合作事宜，现将相关内容整理如下：

**合作要点：**
1. 项目范围：[具体描述]
2. 时间节点：[预计开始和结束时间]
3. 预算范围：[金额区间]

如有任何问题或需要进一步讨论，请随时与我联系。

期待您的回复！

此致
敬礼

[您的姓名]
[职位]
[联系方式]

---

请根据实际情况修改方括号中的内容。需要我帮你调整任何部分吗？`,

    react: `# React 应用性能优化指南

## 1. 组件优化

### 使用 React.memo
\`\`\`jsx
const MyComponent = React.memo(({ data }) => {
  return <div>{data.name}</div>
})
\`\`\`

### 使用 useMemo 和 useCallback
\`\`\`javascript
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b])
const memoizedCallback = useCallback(() => doSomething(a, b), [a, b])
\`\`\`

## 2. 代码分割

\`\`\`javascript
const LazyComponent = React.lazy(() => import('./LazyComponent'))

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <LazyComponent />
    </Suspense>
  )
}
\`\`\`

## 3. 虚拟列表

对于长列表，使用 **react-window** 或 **react-virtualized**：

\`\`\`javascript
import { FixedSizeList } from 'react-window'

<FixedSizeList
  height={400}
  itemCount={1000}
  itemSize={35}
>
  {Row}
</FixedSizeList>
\`\`\`

## 4. 性能监控

使用 React DevTools Profiler 分析组件渲染性能。

> 🚀 记住：**过早优化是万恶之源**，只在需要时进行优化！`,
}

// 根据输入内容匹配响应
function matchResponse(input: string): string {
    const lowerInput = input.toLowerCase()

    if (lowerInput.includes('vue') || lowerInput.includes('组件')) {
        return mockResponses.code
    }
    if (lowerInput.includes('机器学习') || lowerInput.includes('ml') || lowerInput.includes('学习')) {
        return mockResponses.ml
    }
    if (lowerInput.includes('邮件') || lowerInput.includes('商务')) {
        return mockResponses.email
    }
    if (lowerInput.includes('react') || lowerInput.includes('性能') || lowerInput.includes('优化')) {
        return mockResponses.react
    }

    return mockResponses.default
}

// 流式输出生成器
async function* streamText(text: string, signal?: AbortSignal): AsyncGenerator<string> {
    const chars = text.split('')
    let buffer = ''

    for (let i = 0; i < chars.length; i++) {
        if (signal?.aborted) {
            break
        }

        buffer += chars[i]

        const delay = Math.random() * 20 + 5
        await new Promise(resolve => setTimeout(resolve, delay))

        if (buffer.length >= 3 || i === chars.length - 1) {
            yield buffer
            buffer = ''
        }
    }
}

// 模拟 AI 响应接口
export interface StreamCallbacks {
    onStart?: () => void
    onToken?: (token: string, fullText: string) => void
    onComplete?: (fullText: string) => void
    onError?: (error: Error) => void
}

export async function streamAIResponse(
    userMessage: string,
    callbacks: StreamCallbacks,
    signal?: AbortSignal
): Promise<void> {
    try {
        callbacks.onStart?.()

        await new Promise(resolve => setTimeout(resolve, 500))

        if (signal?.aborted) {
            return
        }

        const response = matchResponse(userMessage)
        let fullText = ''

        for await (const token of streamText(response, signal)) {
            if (signal?.aborted) {
                break
            }

            fullText += token
            callbacks.onToken?.(token, fullText)
        }

        if (!signal?.aborted) {
            callbacks.onComplete?.(fullText)
        }
    } catch (error) {
        if (error instanceof Error && error.name !== 'AbortError') {
            callbacks.onError?.(error)
        }
    }
}

// 生成推荐选项
export function generateSuggestions(): { id: string; text: string }[] {
    const suggestions = [
        '继续深入讲解',
        '给我一个实际例子',
        '有什么最佳实践吗？',
        '可以用中文解释吗？',
    ]

    return suggestions.map(text => ({
        id: generateId(),
        text,
    }))
}