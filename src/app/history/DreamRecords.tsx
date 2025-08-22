"use client"
import { useState, useEffect, useMemo } from 'react';
// Типы данных
interface DreamTag {
  id: string;
  name: string;
  color: string;
}

interface MoodColor {
  id: string;
  name: string;
  color: string;
  bgColor: string;
}

interface DreamRecord {
  id: string;
  title: string;
  description: string;
  fullText: string;
  tags: DreamTag[];
  mood: MoodColor;
  createdAt: Date;
  userId: string;
}

// Пропсы компонента
interface DreamRecordsProps {
  records: DreamRecord[];
  onRecordClick?: (record: DreamRecord) => void;
}

// Компонент для отображения записей снов
const DreamRecords: React.FC<DreamRecordsProps> = ({ records, onRecordClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'date' | 'title'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Получаем уникальные теги и настроения для фильтров
  const allTags = useMemo(() => {
    const tags = records.flatMap(record => record.tags);
    return Array.from(new Set(tags.map(tag => tag.id)))
      .map(id => tags.find(tag => tag.id === id)!);
  }, [records]);

  const allMoods = useMemo(() => {
    const moods = records.map(record => record.mood);
    return Array.from(new Set(moods.map(mood => mood.id)))
      .map(id => moods.find(mood => mood.id === id)!);
  }, [records]);

  // Фильтрация и сортировка записей
  const filteredRecords = useMemo(() => {
    return records
      .filter(record => {
        // Поиск по тексту
        const matchesSearch = searchTerm === '' ||
          record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          record.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          record.fullText.toLowerCase().includes(searchTerm.toLowerCase());

        // Фильтр по тегам
        const matchesTags = selectedTags.length === 0 ||
          record.tags.some(tag => selectedTags.includes(tag.id));

        // Фильтр по настроению
        const matchesMoods = selectedMoods.length === 0 ||
          selectedMoods.includes(record.mood.id);

        return matchesSearch && matchesTags && matchesMoods;
      })
      .sort((a, b) => {
        if (sortBy === 'date') {
          return sortOrder === 'asc'
            ? a.createdAt.getTime() - b.createdAt.getTime()
            : b.createdAt.getTime() - a.createdAt.getTime();
        } else {
          return sortOrder === 'asc'
            ? a.title.localeCompare(b.title)
            : b.title.localeCompare(a.title);
        }
      });
  }, [records, searchTerm, selectedTags, selectedMoods, sortBy, sortOrder]);

  // Обработчики фильтров
  const handleTagToggle = (tagId: string) => {
    setSelectedTags(prev =>
      prev.includes(tagId)
        ? prev.filter(id => id !== tagId)
        : [...prev, tagId]
    );
  };

  const handleMoodToggle = (moodId: string) => {
    setSelectedMoods(prev =>
      prev.includes(moodId)
        ? prev.filter(id => id !== moodId)
        : [...prev, moodId]
    );
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedTags([]);
    setSelectedMoods([]);
  };

  return (
    <div className="dream-records-container">
      {/* Панель поиска и фильтров */}
      <div className="filters-panel">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search dreams..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className='filters-container'>
        <div className="filter-section">
          <div className="dropdown">
            <div className='filter-button-container'>
              <img src="tag.png" alt="" className='filter-icon' /> Tags
            </div>
            <div className="tags-filter dropdown-content">
              {allTags.map(tag => (
                <button
                  key={tag.id}
                  onClick={() => handleTagToggle(tag.id)}
                  className={`tag-filter-btn ${selectedTags.includes(tag.id) ? 'active' : ''}`}
                >
                  {tag.name}
                </button>
              ))}
            </div>
          </div>

        </div>

        <div className="filter-section">
          <div className="dropdown2">
            <div className='filter-button-container'><img src="mood.png" alt="" className='filter-icon' /> Mood</div>
            <div className="moods-filter dropdown-content2">
              {allMoods.map(mood => (
                <button
                  key={mood.id}
                  onClick={() => handleMoodToggle(mood.id)}
                  className={`mood-filter-btn ${selectedMoods.includes(mood.id) ? 'active' : ''}`}
                  style={{
                    backgroundColor: mood.bgColor,
                    borderColor: mood.color
                  }}
                >
                  {mood.name}
                </button>
              ))}
            </div>
          </div>
        </div>


        <div className="sort-section">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'date' | 'title')}
            className="sort-select"
          >
            <option value="date">Date</option>
            <option value="title">Title</option>
          </select>

          <button
            onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
            className="sort-order-btn"
          >
            <img src="arrow.png" className={sortOrder === 'asc' ? " arrow up" : "arrow down"}></img>
          </button>
        </div>

        </div>

        {(searchTerm || selectedTags.length > 0 || selectedMoods.length > 0) && (
          <button onClick={clearFilters} className="clear-filters-btn">
            Clear Filters
          </button>
        )}
      </div>

      {/* Список записей */}
      <div className="dreams-grid">
        {filteredRecords.length === 0 ? (
          <div className="no-records">
            <p>No dreams found matching your criteria</p>
          </div>
        ) : (
          filteredRecords.map(record => (
            <div
              key={record.id}
              className="dream-card"
              onClick={() => onRecordClick?.(record)}
            >
              <div
                className="mood-indicator"
                style={{ backgroundColor: record.mood.color }}
              />

              <h3 className="dream-title">{record.title}</h3>

              <p className="dream-description">
                {record.description.length > 150
                  ? `${record.description.substring(0, 150)}...`
                  : record.description
                }
              </p>

              <div className="dream-tags">
                {record.tags.map(tag => (
                  <span
                    key={tag.id}
                    className="dream-tag"
                    style={{ backgroundColor: tag.color }}
                  >
                    {tag.name}
                  </span>
                ))}
              </div>

              <div className="dream-footer">
                <span className="dream-date">
                  {record.createdAt.toLocaleDateString()}
                </span>
                <span className="dream-mood" style={{ color: record.mood.color }}>
                  {record.mood.name}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};


export default DreamRecords;