"use client"
import { useState } from "react";

const TAGS = [
  "Кошмар", "Друзья", "Любовь", "Путешествие", "Работа", "Семья", "Мистика", "Веселье"
];

const MOOD_COLORS = [
  { name: "Радость", color: "mood-joy" },
  { name: "Грусть", color: "mood-sadness" },
  { name: "Страх", color: "mood-fear" },
  { name: "Спокойствие", color: "mood-calm" },
  { name: "Удивление", color: "mood-surprise" },
];

const BACKGROUNDS = [
  { name: "Ночное небо", value: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)" },
  { name: "Закат", value: "linear-gradient(135deg, #ff6b6b, #ffa5a5, #ffd3b6)" },
  { name: "Океан", value: "linear-gradient(135deg, #0077b6, #00b4d8, #90e0ef)" },
  { name: "Лес", value: "linear-gradient(135deg, #2d6a4f, #40916c, #52b788)" },
  { name: "Лаванда", value: "linear-gradient(135deg, #6d597a, #b56576, #e56b6f)" },
];

export default function Home() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState("");
  const [customTags, setCustomTags] = useState<string[]>([]);
  const [moodColor, setMoodColor] = useState<string>("");
  const [title, setTitle] = useState("");
  const [dream, setDream] = useState("");

  const addCustomTag = () => {
    if (customTag.trim() && !selectedTags.includes(customTag.trim())) {
      setSelectedTags([...selectedTags, customTag.trim()]);
      setCustomTags([...customTags, customTag.trim()]);
      setCustomTag("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setSelectedTags(selectedTags.filter(tag => tag !== tagToRemove));
  };

  return (
    <div
      className="dream-form-container"
    >
      <form
        className="dream-form"
        onSubmit={e => {
          e.preventDefault();
          console.log({ selectedTags, moodColor, dream, title });
        }}
      >
        <div className="form-header">
          <h1 className="form-title">Запиши свой сон!</h1>
          <p className="form-subtitle">Сохрани свои впечатления</p>
        </div>


        <div className="section main-section">
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Название сна"
            className="dream-title-input"
          ></input>
          <textarea
            value={dream}
            onChange={e => setDream(e.target.value)}
            placeholder="Расскажи о своем сне... Какие эмоции ты испытывал? Что запомнилось больше всего?"
            className="dream-textarea"
            rows={6}
          />
        </div>

        {/* Секция тегов */}
        <div className="section">
          <h2 className="section-title">Выбери теги сна</h2>

          {/* Пользовательские теги */}
          {/* Стандартные теги */}
          <div className="tags-container">
            {TAGS.concat(customTags).map(tag => (
              <button
                key={tag}
                type="button"
                className={`tag-button ${selectedTags.includes(tag) ? 'selected' : ''}`}
                onClick={() => {
                  setSelectedTags(selectedTags.includes(tag)
                    ? selectedTags.filter(t => t !== tag)
                    : [...selectedTags, tag])
                  if (customTags.includes(tag)) {
                    setCustomTags(customTags.filter(t => t !== tag));
                  }
                }
                }
              >
                {tag}
              </button>
            ))}
            <div className="custom-tag-input">
              <input
                type="text"
                value={customTag}
                onChange={e => setCustomTag(e.target.value)}
                placeholder="Cвой тег..."
                className="tag-input"
                onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addCustomTag())}
              />
              <button
                type="button"
                onClick={addCustomTag}
                className="add-tag-button"
                disabled={!customTag.trim()}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-plus" viewBox="0 0 16 16">
                  <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Секция настроения */}
        <div className="section">
          <h2 className="section-title">Выбери цвет настроения сна</h2>
          <div className="mood-container">
            {MOOD_COLORS.map(({ name, color }) => (
              <button
                key={name}
                type="button"
                className={`mood-button ${moodColor === name ? 'selected' : ''}`}
                onClick={() => setMoodColor(name)}
              >
                <span className={`mood-color ${color}`} />
                <span className="mood-name">{name}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="submit-button-container">
          <button
            type="submit"
            className="submit-button">
            Сохранить
          </button>
        </div>

      </form>
    </div>
  );
}