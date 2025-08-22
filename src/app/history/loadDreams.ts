import { DreamsData } from './types';
import dreamsData from './testDreams.json';

export const loadDreams = (): DreamsData => {
  // Преобразуем строковые даты в объекты Date
  const dreamsWithDates = dreamsData.dreams.map(dream => ({
    ...dream,
    createdAt: new Date(dream.createdAt)
  }));

  return {
    dreams: dreamsWithDates
  };
};

// Использование:
const { dreams } = loadDreams();
console.log(dreams); 