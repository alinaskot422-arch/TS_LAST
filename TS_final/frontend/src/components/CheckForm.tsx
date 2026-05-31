import React, { useState } from 'react';
import { apiClient } from '../api/api';

interface CheckFormProps {
  onResponse: (response: any) => void;
  onError: (error: string) => void;
}

const CheckForm: React.FC<CheckFormProps> = ({ onResponse, onError }) => {
  const [name, setName] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      onError('Пожалуйста, введите имя');
      return;
    }

    try {
      const response = await apiClient.check(name.trim());
      onResponse(response);
    } catch (error) {
      onError(error instanceof Error ? error.message : 'Ошибка при отправке запроса');
    }
  };

  return (
    <div className="form-card">
      <h3>Проверка имени</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Введите имя для проверки"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Проверить</button>
      </form>
    </div>
  );
};

export default CheckForm;