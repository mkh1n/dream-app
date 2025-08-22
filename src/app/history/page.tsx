"use client"
import { useState } from 'react';
import DreamRecords from './DreamRecords';
import { loadDreams } from './loadDreams';

// Пример данных для демонстрации
const { dreams } = loadDreams();

export default function Home() {
  const [dreamsData] = useState(dreams);

  const handleRecordClick = (record: any) => {
    console.log('Record clicked:', record);
    // Здесь можно открыть модальное окно или перейти на страницу деталей
  };

  return (
 
      <div className="history-section">
        <div className="history-title">Dream Records</div>
        <DreamRecords 
          records={dreamsData} 
          onRecordClick={handleRecordClick}
        />
      </div>
  );
}