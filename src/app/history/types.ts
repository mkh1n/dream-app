// types.ts
export interface DreamTag {
  id: string;
  name: string;
  color: string;
}

export interface MoodColor {
  id: string;
  name: string;
  color: string;
  bgColor: string;
}

export interface DreamRecord {
  id: string;
  title: string;
  description: string;
  fullText: string;
  tags: DreamTag[];
  mood: MoodColor;
  createdAt: Date;
  userId: string;
}

export interface DreamsData {
  dreams: DreamRecord[];
}