import React from 'react';
import { showFormattedDate } from '../utils';
import NoteActionButton from './NoteActionButton';

function NoteItem({ note, onDelete, onArchive, searchKeyword }) {
  const highlightedTitle = !searchKeyword.trim()
    ? note.title
    : note.title
        .split(new RegExp(`(${searchKeyword})`, 'gi'))
        .map((part, index) =>
          part.toLowerCase() === searchKeyword.toLowerCase() ? (
            <mark key={index}>{part}</mark>
          ) : (
            part
          ),
        );
  const highlightedBody = !searchKeyword.trim()
    ? note.body
    : note.body
        .split(new RegExp(`(${searchKeyword})`, 'gi'))
        .map((part, index) =>
          part.toLowerCase() === searchKeyword.toLowerCase() ? (
            <mark key={index}>{part}</mark>
          ) : (
            part
          ),
        );
  return (
    <div className='note-item' data-testid='note-item' data-note-id={note?.id}>
      <div className='note-item__content' data-testid='note-item-content'>
        {/* TODO [Basic] tampilkan judul catatan menggunakan note.title */}
        {/* TODO [Advanced] sorot kata kunci pencarian dalam judul menggunakan elemen <mark>. */}
        <h3 className='note-item__title' data-testid='note-item-title'>
          {highlightedTitle}
        </h3>
        {/* TODO [Basic] gunakan util showFormattedDate untuk menampilkan tanggal dibuat. */}
        <p className='note-item__date' data-testid='note-item-date'>
          {/* {new Date().toISOString()} */}
          {showFormattedDate(note.createdAt)}
        </p>
        {/* TODO [Basic] tampilkan isi catatan dari note.body */}
        {/* TODO [Advanced] sorot kata kunci pencarian dalam isi menggunakan elemen <mark>. */}
        <p className='note-item__body' data-testid='note-item-body'>
          {highlightedBody}
        </p>
      </div>
      <div className='note-item__action' data-testid='note-item-action'>
        {/* TODO [Skilled] pecah tombol aksi menjadi komponen terpisah bernama `NoteActionButton` dengan menerima props `variant` dan `onClick` */}
        <NoteActionButton
          variant='delete'
          onClick={() => {
            onDelete(note.id);
          }}
        >
          Delete
        </NoteActionButton>
        {/* // TODO [Basic] panggil onDelete dengan id catatan. */}
        {/* TODO [Advanced] implementasikan tombol arsip untuk fitur mengarsipkan catatan */}
        <NoteActionButton variant='archive' onClick={() => onArchive(note.id)}>
          Archieve
        </NoteActionButton>
      </div>
    </div>
  );
}

export default NoteItem;
