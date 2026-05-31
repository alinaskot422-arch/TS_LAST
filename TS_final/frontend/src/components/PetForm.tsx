import React, { useState } from 'react';
import { apiClient } from '../api/api';

interface PetFormProps {
  onResponse: (response: any) => void;
  onError: (error: string) => void;
}

const PetForm: React.FC<PetFormProps> = ({ onResponse, onError }) => {
  const [orderNumber, setOrderNumber] = useState('');
  const [petName, setPetName] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(orderNumber);
    
    if (isNaN(num) || num < 1) {
      onError('Пожалуйста, введите корректный порядковый номер');
      return;
    }
    
    if (!petName.trim()) {
      onError('Пожалуйста, введите название животного');
      return;
    }

    try {
      const response = await apiClient.addPet({ 
        orderNumber: num, 
        petName: petName.trim() 
      });
      onResponse(response);
      setOrderNumber('');
      setPetName('');
    } catch (error) {
      onError(error instanceof Error ? error.message : 'Ошибка при отправке запроса');
    }
  };

  return (
    <div className="form-card">
      <h3>/pet - Добавление питомца</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Порядковый номер"
          value={orderNumber}
          onChange={(e) => setOrderNumber(e.target.value)}
          min="1"
        />
        <input
          type="text"
          placeholder="Название животного"
          value={petName}
          onChange={(e) => setPetName(e.target.value)}
        />
        <button type="submit">Добавить</button>
      </form>
    </div>
  );
};

export default PetForm;