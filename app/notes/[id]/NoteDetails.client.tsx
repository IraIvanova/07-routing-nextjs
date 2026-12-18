'use client';

import { fetchNoteById } from '@/lib/api';
import css from './NoteDetails.module.css';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';

const NoteDetailsClient = () => {
  const { id } = useParams<{ id: string }>();

  const {
    data: note,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['note', id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
    retry: 1,
  });

  if (isLoading) return <p>Loading, please wait...</p>;

  if (error || !note)
    return (
      <div className={css.main}>
        <div className={css.container}>
          <p>Something went wrong.</p>
        </div>
      </div>
    );

  const createdDate = new Date(note.createdAt).toLocaleString('en-GB', {
    timeZone: 'UTC',
  });

  return (
    <div className={css.main}>
      <div className={css.container}>
        <div className={css.item}>
          <div className={css.header}>
            <h2>{note.title}</h2>
          </div>
          <p className={css.tag}>{note.tag}</p>
          <p className={css.content}>{note.content}</p>
          <p className={css.date}>{createdDate}</p>
        </div>
      </div>
    </div>
  );
};

export default NoteDetailsClient;
