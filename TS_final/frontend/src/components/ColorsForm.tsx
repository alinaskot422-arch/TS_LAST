import React, { useState } from 'react';
import { apiClient } from '../api/api';

interface ColorsFormProps {
  onResponse: (response: any) => void;
  onError: (error: string) => void;
}

const ColorsForm: React.FC<ColorsFormProps> = ({ onResponse, onError }) => {
  const [orderNumber, setOrderNumber] = useState('');
  const [colors, setColors] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(orderNumber);
    
    if (isNaN(num) || num < 1) {
      onError('Пожалуйста, введите корректный порядковый номер');
      return;
    }
    
    const colorsArray = colors.split(',').map(c => c.trim()).filter(c => c);
    
    if (colorsArray.length === 0) {
      onError('Пожалуйста, введите хотя бы один цвет через запятую');
      return;
    }

    try {
      const response = await apiClient.addColors({ 
        orderNumber: num, 
        colors: colorsArray 
      });
      onResponse(response);
      setOrderNumber('');
      setColors('');
    } catch (error) {
      onError(error instanceof Error ? error.message : 'Ошибка при отправке запроса');
    }
  };

  return (
    <div className="form-card">
      <h3>/colors - Добавление цветов</h3>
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
          placeholder="Цвета (через запятую)"
          value={colors}
          onChange={(e) => setColors(e.target.value)}
        />
        <button type="submit">Добавить цвета</button>
      </form>
    </div>
  );
};

export default ColorsForm;