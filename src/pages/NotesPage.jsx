import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { initialNotes } from '../data/mockData';
import './NotesPage.css';

const CATEGORIES = ['All', 'Teaching', 'Research', 'Administration'];
const PRIORITIES  = ['all', 'high', 'medium', 'low'];

/*
  Notes / To-Do page — shared between standard and admin users.
  Features:
    • Quick-add bar with category + priority selectors
    • Filter by category, priority, or completed/pending
    • Inline edit on double-click (Enter to save, Esc to cancel)
    • Checkbox to toggle done, with strikethrough text
    • Stats strip showing total / pending / done / high-priority counts
    • "Clear completed" button to bulk-remove finished items

  This is the most interactive page in the app — it works entirely
  in local state since there's no backend persistence yet.
  TODO: hook up to localStorage at minimum so notes survive page refresh.
*/
export default function NotesPage({ isAdmin = false }) {
  const storageKey = `ollert_notes_${isAdmin ? 'admin' : 'user'}`;

  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialNotes;
      }
    }
    return initialNotes;
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(notes));
  }, [notes, storageKey]);

  // new note form state
  const [newNoteText, setNewNoteText]         = useState('');
  const [newNotePriority, setNewNotePriority] = useState('medium');
  const [newNoteCategory, setNewNoteCategory] = useState('Teaching');

  // filter controls
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterPriority, setFilterPriority] = useState('all');
  const [showCompleted, setShowCompleted]   = useState(true);

  // inline editing
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText]   = useState('');

  const userName = isAdmin ? 'Dr. Sarah Thompson' : 'Zulikram Zainuddin';

  // ---- derived / computed data ----

  const filteredNotes = notes.filter((note) => {
    if (filterCategory !== 'All' && note.category !== filterCategory) return false;
    if (filterPriority !== 'all' && note.priority !== filterPriority) return false;
    if (!showCompleted && note.completed) return false;
    return true;
  });

  const totalTasks     = notes.length;
  const completedTasks = notes.filter((n) => n.completed).length;
  const pendingTasks   = totalTasks - completedTasks;
  const highPriority   = notes.filter((n) => !n.completed && n.priority === 'high').length;

  // ---- event handlers ----

  function addNote() {
    if (!newNoteText.trim()) return; // don't allow blank notes
    const freshNote = {
      id: `n_${Date.now()}`,
      text: newNoteText.trim(),
      completed: false,
      priority: newNotePriority,
      category: newNoteCategory,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setNotes([freshNote, ...notes]);
    setNewNoteText('');
  }

  function toggleComplete(id) {
    setNotes(
      notes.map((n) => n.id === id ? { ...n, completed: !n.completed } : n)
    );
  }

  function deleteNote(id) {
    setNotes(notes.filter((n) => n.id !== id));
  }

  function startEdit(note) {
    setEditingId(note.id);
    setEditText(note.text);
  }

  function saveEdit(id) {
    if (!editText.trim()) return;
    setNotes(
      notes.map((n) => n.id === id ? { ...n, text: editText.trim() } : n)
    );
    setEditingId(null);
    setEditText('');
  }

  function cancelEdit() {
    setEditingId(null);
    setEditText('');
  }

  function clearCompleted() {
    setNotes(notes.filter((n) => !n.completed));
  }

  // keyboard shortcuts: Enter to add/save, Escape to cancel edit
  function handleKeyDown(e) {
    if (e.key === 'Enter') addNote();
  }

  function handleEditKeyDown(e, id) {
    if (e.key === 'Enter')  saveEdit(id);
    if (e.key === 'Escape') cancelEdit();
  }

  // ---- render ----

  return (
    <Layout userName={userName} isAdmin={isAdmin} navSubtitle={userName}>
      <div className="notes-page" id="notes-page">

        {/* page header */}
        <div className="notes-header">
          <div className="notes-header-left">
            <h2 className="notes-title">📝 Notes & To-Do</h2>
            <p className="notes-subtitle">Keep track of your tasks and reminders</p>
          </div>
          <button className="btn-print" onClick={() => window.print()} id="btn-print-notes">
            Print
          </button>
        </div>

        {/* summary stats strip */}
        <div className="notes-stats" id="notes-stats">
          <div className="notes-stat-item">
            <span className="stat-number">{totalTasks}</span>
            <span className="stat-desc">Total</span>
          </div>
          <div className="notes-stat-item">
            <span className="stat-number pending">{pendingTasks}</span>
            <span className="stat-desc">Pending</span>
          </div>
          <div className="notes-stat-item">
            <span className="stat-number completed">{completedTasks}</span>
            <span className="stat-desc">Done</span>
          </div>
          <div className="notes-stat-item">
            <span className="stat-number high">{highPriority}</span>
            <span className="stat-desc">High Priority</span>
          </div>
          <div className="notes-progress-mini">
            <div className="notes-progress-track">
              <div
                className="notes-progress-fill"
                style={{ width: totalTasks ? `${(completedTasks / totalTasks) * 100}%` : '0%' }}
              />
            </div>
            <span className="notes-progress-label">
              {totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0}% complete
            </span>
          </div>
        </div>

        {/* quick-add bar */}
        <div className="notes-add-section" id="add-note-section">
          <div className="notes-add-row">
            <input
              type="text"
              className="notes-add-input"
              placeholder="What do you need to do?"
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              onKeyDown={handleKeyDown}
              id="input-new-note"
            />
            <select
              className="notes-select"
              value={newNoteCategory}
              onChange={(e) => setNewNoteCategory(e.target.value)}
              id="select-category"
            >
              <option value="Teaching">Teaching</option>
              <option value="Research">Research</option>
              <option value="Administration">Administration</option>
            </select>
            <select
              className="notes-select priority-select"
              value={newNotePriority}
              onChange={(e) => setNewNotePriority(e.target.value)}
              id="select-priority"
            >
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>
            <button className="btn-add-note-action" onClick={addNote} id="btn-add-note">
              + Add
            </button>
          </div>
        </div>

        {/* filter bar */}
        <div className="notes-filters" id="notes-filters">
          <div className="filter-group">
            <span className="filter-label">Category:</span>
            <div className="filter-tabs">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`filter-btn ${filterCategory === cat ? 'active' : ''}`}
                  onClick={() => setFilterCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <span className="filter-label">Priority:</span>
            <div className="filter-tabs">
              {PRIORITIES.map((p) => (
                <button
                  key={p}
                  className={`filter-btn priority-filter ${filterPriority === p ? 'active' : ''}`}
                  onClick={() => setFilterPriority(p)}
                >
                  {p === 'all' ? 'All' : p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <label className="filter-checkbox">
              <input
                type="checkbox"
                checked={showCompleted}
                onChange={(e) => setShowCompleted(e.target.checked)}
              />
              <span>Show completed</span>
            </label>
            {completedTasks > 0 && (
              <button className="btn-clear-completed" onClick={clearCompleted}>
                Clear completed
              </button>
            )}
          </div>
        </div>

        {/* notes list */}
        <div className="notes-list" id="notes-list">
          {filteredNotes.length === 0 ? (
            <div className="notes-empty">
              <span className="notes-empty-icon">📋</span>
              <p className="notes-empty-text">
                {notes.length === 0
                  ? 'No to-dos yet. Add one above!'
                  : 'No items match your filters.'}
              </p>
            </div>
          ) : (
            filteredNotes.map((note) => (
              <div
                className={`note-card ${note.completed ? 'completed' : ''} priority-${note.priority}`}
                key={note.id}
                id={`note-${note.id}`}
              >
                <div className="note-card-left">
                  {/* checkbox */}
                  <button
                    className={`note-checkbox ${note.completed ? 'checked' : ''}`}
                    onClick={() => toggleComplete(note.id)}
                    aria-label={note.completed ? 'Mark as incomplete' : 'Mark as complete'}
                  >
                    {note.completed && (
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M2.5 7L5.5 10L11.5 4"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>

                  <div className="note-content">
                    {editingId === note.id ? (
                      <input
                        type="text"
                        className="note-edit-input"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => handleEditKeyDown(e, note.id)}
                        autoFocus
                      />
                    ) : (
                      <span
                        className={`note-text ${note.completed ? 'strikethrough' : ''}`}
                        onDoubleClick={() => startEdit(note)}
                      >
                        {note.text}
                      </span>
                    )}

                    <div className="note-meta">
                      <span className={`note-category-badge cat-${note.category.toLowerCase()}`}>
                        {note.category}
                      </span>
                      <span className={`note-priority-dot priority-dot-${note.priority}`} />
                      <span className="note-date">{note.createdAt}</span>
                    </div>
                  </div>
                </div>

                {/* action buttons — visible on hover */}
                <div className="note-card-actions">
                  {editingId === note.id ? (
                    <>
                      <button className="note-action-btn save" onClick={() => saveEdit(note.id)} title="Save">
                        ✓
                      </button>
                      <button className="note-action-btn cancel" onClick={cancelEdit} title="Cancel">
                        ✕
                      </button>
                    </>
                  ) : (
                    <>
                      <button className="note-action-btn edit" onClick={() => startEdit(note)} title="Edit">
                        ✏️
                      </button>
                      <button className="note-action-btn delete" onClick={() => deleteNote(note.id)} title="Delete">
                        🗑️
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}
