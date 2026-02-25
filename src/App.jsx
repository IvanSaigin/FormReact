import { useState, useOptimistic, startTransition, useActionState } from 'react'
import './App.css'

const initialComments = [
  {
    id: 1,
    text: "Первый комментарий", pending: false
  },
  {
    id: 2,
    text: "Очень полезная статья 👍", pending: false
  },
  {
    id: 3,
    text: "Спасибо за объяснение!", pending: false
  },
  {
    id: 4,
    text: "Можно пример посложнее?", pending: false
  },
  {
    id: 5,
    text: "Жду продолжения 👀", pending: false
  },
];

function App() {
  const [text, setText] = useState('')
  const [comments, setComments] = useState(initialComments)
  const [state, formAction, isPending] = useActionState(handleSubmit, { success: false, error: false, message: '' })
  // [оптимистичноеСостояние, функцияОбновления]
  const [optimisticComments, addOptimisticComment] = useOptimistic(
    comments, // текущее реальное состояние
    (state, newComment) => {
      return [...state, { ...newComment, pending: true }]
    } // как обновить состояние
  )

  async function handleSubmit(_, formData) {
    const oldText = formData.get('textarea')

    if (!oldText || oldText.trim() === '') {
      return {
        success: false,
        error: true,
        message: 'Комментарий не может быть пустым',
      }
    }
    setText('')

    const newComment = {
      id: Date.now(),
      text: oldText,
      pending: true
    }

    startTransition(() => {
      addOptimisticComment(newComment)
    })

    try {
      await new Promise((resolve, reject) => setTimeout(reject, 2500))

      startTransition(() => {
        setComments(prev => [...prev, { ...newComment, pending: false }])
      })

      return {
        success: true,
        error: false,
        message: 'Комментарий добавлен!',
      }

    } catch (error) {
      startTransition(() => {
        setComments(prev => prev.filter(c => c.id !== newComment.id))
      })

      return {
        success: false,
        error: true,
        message: 'Ошибка при отправке',
      }
    }
  }


  return (
    <div style={{ maxWidth: 500, margin: "0 auto" }}>
      <h2>Комментарии</h2>

      <ul>
        {optimisticComments.map((comment) => (
          <li key={comment.id}>
            {comment.text} {comment.pending && '(отправляется...)'}
          </li>
        ))}
      </ul>
      <div>{state.message}</div>
      <form action={formAction}>
        <textarea name="textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Введите комментарий"
          rows={3}
          style={{ width: "100%", marginBottom: 10 }}
        />
        <button type="submit">Отправить</button>
      </form>
    </div>
  )
}

export default App