import React, { useState } from 'react';
import { apiClient } from '../api/api';

interface SignFormProps {
  onResponse: (response: any) => void;
  onError: (error: string) => void;
}

const SignForm: React.FC<SignFormProps> = ({ onResponse, onError }) => {
  const [name, setName] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      onError('Пожалуйста, введите имя');
      return;
    }

    try {
      const response = await apiClient.sign({ name: name.trim() });
      onResponse(response);
      setName('');
    } catch (error) {
      onError(error instanceof Error ? error.message : 'Ошибка при отправке запроса');
    }
  };

  return (
    <div className="form-card">
      <h3>/sign - Регистрация имени</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Введите имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Отправить</button>
      </form>
    </div>
  );
};

export default SignForm;