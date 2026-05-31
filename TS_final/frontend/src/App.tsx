import React, { useState } from 'react';
import './App.css';

// Типы данных 
interface SignResponse {
  name: string;
  orderNumber: number;
}

interface CheckResponse {
  exists: boolean;
  orderNumber?: number;
  message: string;
}

interface CreateResponse {
  name: string;
  surname: string;
  orderNumber: number;
  message: string;
}

interface PetResponse {
  orderNumber: number;
  name: string;
  pets: string[];
  message: string;
}

interface ColorsResponse {
  orderNumber: number;
  name: string;
  colors: string[];
  message: string;
}

const API_URL = 'http://localhost:5000';

function App() {
  // Состояния для каждой формы
  const [signName, setSignName] = useState('');
  const [checkName, setCheckName] = useState('');
  const [createName, setCreateName] = useState('');
  const [createSurname, setCreateSurname] = useState('');
  const [petNumber, setPetNumber] = useState('');
  const [petName, setPetName] = useState('');
  const [colorsNumber, setColorsNumber] = useState('');
  const [colorsList, setColorsList] = useState('');
  
  // Состояния для ответов и ошибок
  const [response, setResponse] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  // Функция для очистки сообщений
  const clearMessages = () => {
    setResponse(null);
    setError(null);
  };

  // 1. Функция для /sign
  const handleSign = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();
    
    if (!signName.trim()) {
      setError('Введите имя');
      return;
    }

    try {
      const res = await fetch(`${API_URL}/sign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: signName })
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error);
      setResponse(data);
      setSignName('');
    } catch (err: any) {
      setError(err.message);
    }
  };

  // 2. Функция для /check
  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();
    
    if (!checkName.trim()) {
      setError('Введите имя');
      return;
    }

    try {
      const res = await fetch(`${API_URL}/check?name=${checkName}`);
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error);
      setResponse(data);
      setCheckName('');
    } catch (err: any) {
      setError(err.message);
    }
  };

  // 3. Функция для /create
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();
    
    if (!createName.trim() || !createSurname.trim()) {
      setError('Заполните имя и фамилию');
      return;
    }

    try {
      const res = await fetch(`${API_URL}/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: createName, surname: createSurname })
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error);
      setResponse(data);
      setCreateName('');
      setCreateSurname('');
    } catch (err: any) {
      setError(err.message);
    }
  };

  // 4. Функция для /pet
  const handlePet = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();
    
    const num = parseInt(petNumber);
    if (isNaN(num) || num < 1) {
      setError('Введите корректный номер');
      return;
    }
    if (!petName.trim()) {
      setError('Введите животное');
      return;
    }

    try {
      const res = await fetch(`${API_URL}/pet`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderNumber: num, petName: petName.trim() })
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error);
      setResponse(data);
      setPetNumber('');
      setPetName('');
    } catch (err: any) {
      setError(err.message);
    }
  };

  // 5. Функция для /colors
  const handleColors = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();
    
    const num = parseInt(colorsNumber);
    if (isNaN(num) || num < 1) {
      setError('Введите корректный номер');
      return;
    }
    
    const colorsArray = colorsList.split(',').map(c => c.trim()).filter(c => c);
    if (colorsArray.length === 0) {
      setError('Введите хотя бы один цвет');
      return;
    }

    try {
      const res = await fetch(`${API_URL}/colors`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderNumber: num, colors: colorsArray })
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error);
      setResponse(data);
      setColorsNumber('');
      setColorsList('');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="app">
      <h1>Форма</h1>
      
      <div className="forms-grid">
        {/* Форма 1: Sign */}
        <div className="form-block">
          <h2>1.Зарегистрировать имя</h2>
          <form onSubmit={handleSign}>
            <input 
              type="text" 
              placeholder="Ваше имя"
              value={signName}
              onChange={(e) => setSignName(e.target.value)}
            />
            <button type="submit">Отправить</button>
          </form>
        </div>

        {/* Форма 2: Check */}
        <div className="form-block">
          <h2>2.Проверить имя</h2>
          <form onSubmit={handleCheck}>
            <input 
              type="text" 
              placeholder="Имя для проверки"
              value={checkName}
              onChange={(e) => setCheckName(e.target.value)}
            />
            <button type="submit">Проверить</button>
          </form>
        </div>

        {/* Форма 3: Create */}
        <div className="form-block">
          <h2>3.Создать пользователя</h2>
          <form onSubmit={handleCreate}>
            <input 
              type="text" 
              placeholder="Имя"
              value={createName}
              onChange={(e) => setCreateName(e.target.value)}
            />
            <input 
              type="text" 
              placeholder="Фамилия"
              value={createSurname}
              onChange={(e) => setCreateSurname(e.target.value)}
            />
            <button type="submit">Создать</button>
          </form>
        </div>

        {/* Форма 4: Pet */}
        <div className="form-block">
          <h2>4.Добавить питомца</h2>
          <form onSubmit={handlePet}>
            <input 
              type="number" 
              placeholder="Номер пользователя"
              value={petNumber}
              onChange={(e) => setPetNumber(e.target.value)}
            />
            <input 
              type="text" 
              placeholder="Питомец пользователя"
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
            />
            <button type="submit">Добавить</button>
          </form>
        </div>

        {/* Форма 5: Colors */}
        <div className="form-block">
          <h2>5.Добавить цвета</h2>
          <form onSubmit={handleColors}>
            <input 
              type="number" 
              placeholder="Номер пользователя"
              value={colorsNumber}
              onChange={(e) => setColorsNumber(e.target.value)}
            />
            <input 
              type="text" 
              placeholder="Цвета через запятую"
              value={colorsList}
              onChange={(e) => setColorsList(e.target.value)}
            />
            <button type="submit">Добавить</button>
          </form>
        </div>
      </div>

      {/* Блок с ответами */}
      <div className="results">
        <button onClick={clearMessages} className="clear-btn">
           Очистить
        </button>
        
        {error && (
          <div className="error-box">
            <strong>Ошибка:</strong>
            <p>{error}</p>
          </div>
        )}
        
        {response && (
          <div className="response-box">
            <strong>Ответ сервера:</strong>
            <pre>{JSON.stringify(response, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;