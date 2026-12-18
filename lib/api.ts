import type { NewNote, Note, NoteTag } from '@/types/note';
import axios from 'axios';

export interface FetchNotesRequest {
  page: number;
  search: string;
  perPage: number;
  tag?: NoteTag;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

const API = axios.create({
  baseURL: 'https://notehub-public.goit.study/api/notes',
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
  },
});
export const PER_PAGE = 12;

export const fetchNotes = async (data: FetchNotesRequest): Promise<FetchNotesResponse> => {
  const res = await API.get<FetchNotesResponse>('/', {
    params: data,
  });
  return res.data;
};

export const createNote = async (createNoteObj: NewNote): Promise<Note> => {
  const res = await API.post<Note>('/', createNoteObj);
  return res.data;
};

export const deleteNote = async (id: string): Promise<Note> => {
  const res = await API.delete<Note>(`/${id}`);
  return res.data;
};

export const fetchNoteById = async (id: string): Promise<Note> => {
  const res = await API.get<Note>(`/${id}`);
  return res.data;
};
