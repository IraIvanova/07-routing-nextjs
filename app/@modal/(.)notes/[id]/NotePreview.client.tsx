'use client';

import css from './NotePreview.module.css';
import Modal from '@/components/Modal/Modal';
import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { fetchNoteById } from '@/lib/api';

export default function NotePreviewClient() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();

  const close = () => router.back();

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

  return (
    <Modal onClose={close}>
      <button type="button" className={css.backBtn} onClick={close}>
        Close
      </button>
      <div className={css.container}>
        {isLoading && <p>Loading, please wait...</p>}

        {error && <p>Something went wrong.</p>}

        {note && (
          <div className={css.item}>
            <div className={css.header}>
              <h2>{note.title}</h2>
            </div>

            <p className={css.tag}>{note.tag}</p>
            <p className={css.content}>{note.content}</p>

            <p className={css.date}>
              {new Date(note.createdAt).toLocaleString('en-GB', {
                timeZone: 'UTC',
              })}
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
}
