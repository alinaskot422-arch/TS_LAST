import React, { useState } from 'react';
import { apiClient } from '../api/api';

interface CreateFormProps {
  onResponse: (response: any) => void;
  onError: (error: string) => void;
}

const CreateForm: React.FC<CreateFormProps> = ({ onResponse, onError }) => {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !surname.trim()) {
      onError('Пожалуйста, заполните имя и фамилию');
      return;
    }

    try {
      const response = await apiClient.create({ 
        name: name.trim(), 
        surname: surname.trim() 
      });
      onResponse(response);
      setName('');
      setSurname('');
    } catch (error) {
      onError(error instanceof Error ? error.message : 'Ошибка при отправке запроса');
    }
  };

  return (
    <div className="form-card">
      <h3>/create - Создание пользователя</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Фамилия"
          value={surname}
          onChange={(e) => setSurname(e.target.value)}
        />
        <button type="submit">Создать</button>
      </form>
    </div>
  );
};

export default CreateForm;