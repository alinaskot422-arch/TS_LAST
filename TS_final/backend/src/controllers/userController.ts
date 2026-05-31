import { Request, Response } from 'express';
import { users } from '../data/store';
import { 
  User,             
  SignResponse, 
  CheckResponse, 
  CreateRequest, 
  CreateResponse,
  PetRequest,
  PetResponse,
  ColorsRequest,
  ColorsResponse,
  ErrorResponse 
} from '../types';

export class UserController {
  // POST /sign
  static sign = (req: Request<{}, {}, { name: string }>, res: Response<SignResponse | ErrorResponse>): void => {
    try {
      const { name } = req.body;
      
      if (!name || typeof name !== 'string' || name.trim() === '') {
        res.status(400).json({ error: 'Имя обязательно и должно быть строкой' });
        return;
      }

      const trimmedName = name.trim();
      const existingUser = users.find(u => u.name === trimmedName);
      
      if (existingUser) {
        const orderNumber = users.findIndex(u => u.name === trimmedName);
        res.status(200).json({ 
          name: trimmedName, 
          orderNumber: orderNumber + 1 
        });
        return;
      }

      const newUser: User = {
        name: trimmedName,
        pets: [],
        colors: []
      };
      
      users.push(newUser);
      const orderNumber = users.length;
      
      res.status(200).json({ 
        name: trimmedName, 
        orderNumber 
      });
    } catch (error) {
      res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
  };

  // GET /check
  static check = (req: Request<{}, {}, {}, { name: string }>, res: Response<CheckResponse | ErrorResponse>): void => {
    try {
      const { name } = req.query;
      
      if (!name || typeof name !== 'string' || name.trim() === '') {
        res.status(400).json({ error: 'Имя обязательно и должно быть строкой' });
        return;
      }

      const trimmedName = name.trim();
      const userIndex = users.findIndex(u => u.name === trimmedName);
      
      if (userIndex === -1) {
        res.status(200).json({ 
          exists: false, 
          message: `Пользователь с именем '${trimmedName}' не найден` 
        });
        return;
      }
      
      res.status(200).json({ 
        exists: true, 
        orderNumber: userIndex + 1,
        message: `Пользователь '${trimmedName}' найден. Порядковый номер: ${userIndex + 1}`
      });
    } catch (error) {
      res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
  };

  // POST /create
  static create = (req: Request<{}, {}, CreateRequest>, res: Response<CreateResponse | ErrorResponse>): void => {
    try {
      const { name, surname } = req.body;
      
      if (!name || typeof name !== 'string' || name.trim() === '') {
        res.status(400).json({ error: 'Имя обязательно и должно быть строкой' });
        return;
      }
      
      if (!surname || typeof surname !== 'string' || surname.trim() === '') {
        res.status(400).json({ error: 'Фамилия обязательна и должна быть строкой' });
        return;
      }

      const trimmedName = name.trim();
      const trimmedSurname = surname.trim();
      const existingUserIndex = users.findIndex(u => u.name === trimmedName);
      
      if (existingUserIndex !== -1) {
        users[existingUserIndex].surname = trimmedSurname;
        res.status(200).json({ 
          name: trimmedName, 
          surname: trimmedSurname,
          orderNumber: existingUserIndex + 1,
          message: `Фамилия '${trimmedSurname}' добавлена к существующему пользователю '${trimmedName}'`
        });
        return;
      }
      
      const newUser: User = {
        name: trimmedName,
        surname: trimmedSurname,
        pets: [],
        colors: []
      };
      
      users.push(newUser);
      const orderNumber = users.length;
      
      res.status(200).json({ 
        name: trimmedName, 
        surname: trimmedSurname,
        orderNumber,
        message: `Создан новый пользователь '${trimmedName} ${trimmedSurname}'`
      });
    } catch (error) {
      res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
  };

  // POST /pet
  static addPet = (req: Request<{}, {}, PetRequest>, res: Response<PetResponse | ErrorResponse>): void => {
    try {
      const { orderNumber, petName } = req.body;
      
      if (!orderNumber || typeof orderNumber !== 'number' || orderNumber < 1) {
        res.status(400).json({ error: 'Порядковый номер должен быть положительным числом' });
        return;
      }
      
      if (!petName || typeof petName !== 'string' || petName.trim() === '') {
        res.status(400).json({ error: 'Название животного обязательно и должно быть строкой' });
        return;
      }

      const userIndex = orderNumber - 1;
      
      if (userIndex >= users.length || userIndex < 0) {
        res.status(404).json({ error: `Пользователь с порядковым номером ${orderNumber} не найден` });
        return;
      }
      
      const trimmedPetName = petName.trim();
      users[userIndex].pets.push(trimmedPetName);
      
      res.status(200).json({ 
        orderNumber,
        name: users[userIndex].name,
        pets: users[userIndex].pets,
        message: `Животное '${trimmedPetName}' добавлено пользователю '${users[userIndex].name}'`
      });
    } catch (error) {
      res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
  };

  // POST /colors
  static addColors = (req: Request<{}, {}, ColorsRequest>, res: Response<ColorsResponse | ErrorResponse>): void => {
    try {
      const { orderNumber, colors } = req.body;
      
      if (!orderNumber || typeof orderNumber !== 'number' || orderNumber < 1) {
        res.status(400).json({ error: 'Порядковый номер должен быть положительным числом' });
        return;
      }
      
      if (!colors || !Array.isArray(colors) || colors.length === 0) {
        res.status(400).json({ error: 'Цвета должны быть переданы в виде массива строк' });
        return;
      }
      
      if (!colors.every(color => typeof color === 'string' && color.trim() !== '')) {
        res.status(400).json({ error: 'Все цвета должны быть непустыми строками' });
        return;
      }

      const userIndex = orderNumber - 1;
      
      if (userIndex >= users.length || userIndex < 0) {
        res.status(404).json({ error: `Пользователь с порядковым номером ${orderNumber} не найден` });
        return;
      }
      
      const trimmedColors = colors.map(color => color.trim());
      users[userIndex].colors.push(...trimmedColors);
      
      res.status(200).json({ 
        orderNumber,
        name: users[userIndex].name,
        colors: users[userIndex].colors,
        message: `Цвета (${trimmedColors.join(', ')}) добавлены пользователю '${users[userIndex].name}'`
      });
    } catch (error) {
      res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
  };
}