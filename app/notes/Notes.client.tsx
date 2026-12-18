'use client';

import SearchBox from '@/components/SearchBox/SearchBox';
import Pagination from '@/components/Pagination/Pagination';
import Modal from '@/components/Modal/Modal';
import type { NewNote, NoteTag } from '@/types/note';
import { createNote, deleteNote, fetchNotes, PER_PAGE } from '@/lib/api';
import css from './page.module.css';
import { useState } from 'react';
import NoteForm from '@/components/NoteForm/NoteForm';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useDebouncedCallback } from 'use-debounce';
import NoteList from '@/components/NoteList/NoteList';

type Props = {
  tag?: NoteTag;
};

export default function NotesClient({ tag }: Props) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const queryClient = useQueryClient();

  const handleSearch = useDebouncedCallback((query: string) => {
    setSearchQuery(query.trim());
    setCurrentPage(1);
  }, 300);

  const handleClick = async () => setIsModalOpen(!isModalOpen);
  const handleClose = () => setIsModalOpen(false);

  const fetchNotesRequest = {
    page: currentPage,
    search: searchQuery,
    perPage: PER_PAGE,
    tag: tag,
  };

  const { data, isPending } = useQuery({
    queryKey: ['notes', currentPage, searchQuery, tag],
    queryFn: () => fetchNotes(fetchNotesRequest),
    placeholderData: keepPreviousData,
    refetchOnMount: false,
    retry: 1,
    throwOnError: true,
  });
  const totalPages = data?.totalPages ?? 0;

  const mutation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      setIsModalOpen(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const handleCreateNote = (newNote: NewNote) => mutation.mutate(newNote);
  const handleDeleteNote = (id: string) => deleteMutation.mutate(id);

  return (
    <div className={css.app}>
      <div className={css.toolbar}>
        <SearchBox onChange={handleSearch} />
        {totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}
        <button className={css.button} onClick={handleClick}>
          Create note +
        </button>
      </div>
      {isPending && <p>Loading notes...</p>}
      {data && data.notes.length > 0 && <NoteList notes={data.notes} onDelete={handleDeleteNote} />}
      {data && data.notes.length === 0 && <p>No notes found.</p>}
      {isModalOpen && (
        <Modal onClose={handleClose}>
          <NoteForm
            onSubmit={handleCreateNote}
            onClose={handleClose}
            isPending={mutation.isPending}
          />
        </Modal>
      )}
    </div>
  );
}
