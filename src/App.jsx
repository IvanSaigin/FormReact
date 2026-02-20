import { useState } from 'react'
import { useForm } from 'react-hook-form';
import './App.css'
import * as yup from 'yup'
import { useRef } from 'react'
import { yupResolver } from '@hookform/resolvers/yup'


const validateInput = yup.object().shape({

  email: yup.string().email('Неверный формат почты').required('Поле должно быть заполнено'),
  password: yup.string().min(8, 'не должно быть меньше 8 символов').matches(/[\w\\b_!%:?*()-@#$%^&]*/, 'Должен содержать цифры, заглавные и прописные буквы и спец символы').required('Поле должно быть заполнено'),
  repeatPassword: yup.string().oneOf([yup.ref('password')], 'Пароли не совпадают').required('Поле должно быть заполнено')
})


function App() {

  const refButton = useRef(null)

  const { register, handleSubmit, formState: { errors, isValid }, reset } = useForm({
    defaultValues: {
      email: '',
      password: '',
      repeatPassword: ''
    }, resolver: yupResolver(validateInput), mode: "all"
  })

  console.log(isValid)
  console.log(refButton.current)

  if (isValid) {
    console.log(refButton.current)
    refButton.current?.focus()
  }
  const onSubmit = (date) => {
    reset({
      email: '',
      password: '',
      repeatPassword: ''
    })
    console.log(date)
  }

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit(onSubmit)}>
        <h2>Регистрация</h2>

        <input type="email" placeholder="Email" {...register("email")} />
        {errors.email && <span className='block-rules block-rules_red block-span_red'>{errors.email.message}</span>}

        <input type="password" placeholder="Пароль" {...register("password")} />
        {errors.password && <span className='block-rules block-rules_red block-span_red'>{errors.password.message}</span>}

        <input type="password" placeholder="Повторите пароль" {...register("repeatPassword")} />
        {errors.repeatPassword && <span className='block-rules block-rules_red block-span_red'>{errors.repeatPassword.message}</span>}

        <button ref={refButton} type="submit" disabled={!isValid}>
          Зарегистрироваться
        </button>
      </form>
    </div>
  )
}

export default App
