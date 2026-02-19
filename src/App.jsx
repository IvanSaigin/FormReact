import { useState } from 'react'
import './App.css'
import * as yup from 'yup'
import { useRef } from 'react'

const validatePassword = yup.string().min(8, 'minLength')
  .matches(/[!@#$%^&*()_+=]/, 'specialChar').matches(/[A-ZА-Я]/, 'upperCase').matches(/[a-zа-я]/, 'lowerCase').matches(/[0-9]/, 'number')

const validateEmail = yup.string().email()


function App() {


  const refButton = useRef(null)

  const [inputValue, setInputValue] = useState({
    email: '',
    password: '',
    repeatPassword: ''
  })

  const [inputErrors, setInputErrors] = useState({
    email: false,
    password: false,
    repeatPassword: false
  })

  const [massageValidate, setMassageValidate] = useState([
    { massage: "Пароль должен содержать не менее 8 символов", isSuccess: false, tagError: 'minLength' },
    { massage: "Пароль должен содержать как минимум 1 специальный символ", isSuccess: false, tagError: 'specialChar' },
    { massage: "Пароль должен содержать как минимум 1 заглавную букву", isSuccess: false, tagError: 'upperCase' },
    { massage: "Пароль должен содержать как минимум 1 строчную букву", isSuccess: false, tagError: 'lowerCase' },
    { massage: "Пароль должен содержать как минимум 1 цифру", isSuccess: false, tagError: 'number' }
  ])


  const setFieldError = (field, value) => {
    setInputErrors(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const isFormValid = (values, errors) => Object.values(values).every(Boolean) && Object.values(errors).every(value => !value)

  const onChangeInput = (name, newValue) => {

    setInputValue(prev => ({ ...prev, [name]: newValue }));

    // Проверка пароля
    if (name === 'password') {
      try {

        validatePassword.validateSync(newValue, { abortEarly: false });

        setMassageValidate(prev =>
          prev.map(item => ({ ...item, isSuccess: true }))
        );

        setFieldError(name, false);

      } catch (err) {

        setMassageValidate(prev =>
          prev.map(item => ({
            ...item,
            isSuccess: !err.errors.includes(item.tagError)
          }))
        );

        setFieldError(name, true);

      }
    }

    if (name === 'repeatPassword') {
      inputErrors.repeatPassword =
        newValue !== inputValue.password
    }

    if (isFormValid(inputValue, inputErrors)) {
      refButton.current?.focus()
    }
  };

  const onBlurRepeatPassword = ({ target }) => {
    setInputErrors(prev => ({
      ...prev,
      repeatPassword: target.value !== inputValue.password
    }))
  }


  const onBlurEmail = ({ target }) => {
    try {
      validateEmail.validateSync(target.value)
      setFieldError(target.name, false);

    } catch (err) {
      setFieldError(target.name, true);

    }

  }

  const onSubmit = (e) => {
    e.preventDefault()

    console.log(inputValue)

  }

  return (
    <div className="container">
      <form className="form" onSubmit={onSubmit}>

        <h2>Регистрация</h2>

        <input
          type="email"
          placeholder="Email"
          name='email'
          value={inputValue.email}
          onBlur={onBlurEmail}
          onChange={({ target }) => onChangeInput(target.name, target.value)}

        />
        {inputErrors.email && <span className='block-rules block-rules_red block-span_red'>Неверный формат email</span>}

        <input
          type="password"
          name='password'
          placeholder="Пароль"
          onChange={({ target }) => onChangeInput(target.name, target.value)}
          value={inputValue.password}
        />

        <div className={`block-rules`}>
          {massageValidate.map((value, index) => (
            <span className={`password-span_green ${value.isSuccess ? 'success block-span_green' : 'error block-span_red'}`} key={index}>{value.massage}</span>
          ))}
        </div>

        <input
          type="password"
          name='repeatPassword'
          placeholder="Повторите пароль"
          value={inputValue.repeatPassword}
          onChange={({ target }) => onChangeInput(target.name, target.value)}
          onBlur={onBlurRepeatPassword}

        />

        {inputErrors.repeatPassword && <span className='block-rules block-rules_red block-span_red'>Пароли не совпадает</span>}

        <button ref={refButton} disabled={!isFormValid} type="submit">Зарегистрироваться</button>

      </form>
    </div>
  )
}

export default App
