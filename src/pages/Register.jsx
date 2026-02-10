import React, { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

function Register() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const refName = useRef();
  const refEmail = useRef();
  const refPassword = useRef();
  const refPasswordConf = useRef();

  const onSubmit = (ev) => {
    ev.preventDefault();
    // In static version, just redirect to dashboard
    navigate('/dashboard');
  };

  return (
    <div className="flex justify-center items-center flex-1 dark:bg-gray-900">
      <form action="" className="w-80 flex flex-col gap-4" onSubmit={onSubmit}>
        <h3 className="font-bold text-3xl text-center dark:text-white">{t('auth.createAccount')}</h3>
        <input
          type="text"
          placeholder={t('auth.fullName')}
          className="w-full px-3 py-5 border dark:border-gray-600 dark:bg-gray-800 dark:text-white outline-none rounded-md"
          ref={refName}
        />
        <input
          type="email"
          placeholder={t('auth.email')}
          className="w-full px-3 py-5 border dark:border-gray-600 dark:bg-gray-800 dark:text-white outline-none rounded-md"
          ref={refEmail}
        />
        <input
          type="password"
          placeholder={t('auth.password')}
          className="w-full border dark:border-gray-600 dark:bg-gray-800 dark:text-white outline-none rounded-md px-3 py-5"
          ref={refPassword}
        />
        <input
          type="password"
          placeholder={t('auth.passwordConfirmation')}
          className="w-full border dark:border-gray-600 dark:bg-gray-800 dark:text-white outline-none rounded-md px-3 py-5"
          ref={refPasswordConf}
        />
        <button
          type="submit"
          className="w-full bg-green-600 dark:bg-green-700 text-white px-3 py-5 rounded-md"
        >
          {t('auth.signup')}
        </button>
        <Link className="underline text-sm text-[#444] dark:text-gray-300 font-bold" to="/login">
          {t('auth.haveAccount')}
        </Link>
      </form>
    </div>
  );
}

export default Register;
