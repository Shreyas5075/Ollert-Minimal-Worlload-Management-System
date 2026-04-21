import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { roleDetail } from '../data/mockData';
import './RoleDetail.css';

/*
  Detailed view for a single role (e.g. "Big Data Analytics").
  Left panel: mini list of roles in the same category + year.
  Right panel: timetable grid showing which hours are scheduled,
  plus a notes section where the user can jot down reminders.

  When the user clicks a row in the roles-history table, they
  land here. The timetable maps to the UoL 5-day week (no Sat/Sun).
*/
export default function RoleDetail() {
  const [selectedRole, setSelectedRole] = useState('rl_bd'); // Big Data selected
  
  // Local persistence for role notes, matching notes to their specific role ID
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem(`ollert_role_notes_${selectedRole}`);
    return saved ? JSON.parse(saved) : roleDetail.notes;
  });

  useEffect(() => {
    localStorage.setItem(`ollert_role_notes_${selectedRole}`, JSON.stringify(notes));
  }, [notes, selectedRole]);

  // Load correct notes when switching roles
  useEffect(() => {
    const saved = localStorage.getItem(`ollert_role_notes_${selectedRole}`);
    setNotes(saved ? JSON.parse(saved) : roleDetail.notes);
  }, [selectedRole]);

  function handleAddNote() {
    const text = prompt('Enter note text:');
    if (!text) return;
    setNotes([...notes, { id: Date.now(), text }]);
  }

  const { title, category, year, roles, timetable } = roleDetail;

  return (
    <Layout userName="Zulikram Zainuddin" navSubtitle="Zulikram Zainuddin">
      <div className="role-detail" id="role-detail-page">
        <div className="role-detail-layout">

          {/* left mini-panel — lists roles so user can switch between them */}
          <div className="role-list-panel" id="role-list-panel">
            <div className="role-list-header">
              <span className="role-list-category">{category}.</span>
              <span className="role-list-year">{year}</span>
            </div>
            <div className="role-list">
              {roles.map((role) => (
                <div
                  key={role.id}
                  className={`role-list-item ${selectedRole === role.id ? 'active' : ''}`}
                  onClick={() => setSelectedRole(role.id)}
                >
                  {role.name}
                </div>
              ))}
            </div>
          </div>

          {/* main content area */}
          <div className="role-main-panel">
            <div className="role-main-header">
              <h2 className="role-main-title">{title}</h2>
              <button className="btn-print" id="btn-print-role" onClick={() => window.print()}>
                Print
              </button>
            </div>

            {/* timetable grid — each column is a weekday */}
            <div className="activity-section" id="activity-section">
              <h3 className="activity-heading">Activity</h3>
              <div className="timetable-grid">
                {timetable.days.map((day) => (
                  <div className="timetable-day" key={day}>
                    <div className="timetable-day-header">{day}</div>
                    <div className="timetable-slots">
                      {timetable.slots.map((slot, idx) => {
                        // grab first three letters of day name to match the slot key
                        const dayKey = day.substring(0, 3).toLowerCase();
                        const active = slot[dayKey];
                        return (
                          <div
                            key={idx}
                            className={`timetable-slot ${active ? 'active' : ''}`}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* notes panel — initially empty, user can add notes */}
            <div className="notes-panel" id="notes-panel">
              <div className="notes-header">
                <span className="notes-title">Notes</span>
              </div>
              <button
                className="btn-add-note"
                onClick={handleAddNote}
              >
                add notes +
              </button>
              {notes.map((note) => (
                <div className="note-item" key={note.id}>
                  <span>{note.text || 'New note...'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
