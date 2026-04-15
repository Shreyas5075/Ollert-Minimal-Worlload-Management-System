import Navbar from './Navbar';
import Sidebar from './Sidebar';
import './Layout.css';

/*
  Shared shell that wraps every authenticated page.
  Navbar sits on top, sidebar + main content sit side-by-side below it.
  We pass navSubtitle so the navbar can show whose dashboard this is.
*/
export default function Layout({ children, userName, isAdmin = false, navSubtitle }) {
  return (
    <div className="layout" id="app-layout">
      <Navbar subtitle={navSubtitle} />

      <div className="layout-body">
        <Sidebar userName={userName} isAdmin={isAdmin} />
        <main className="layout-main">
          {children}
        </main>
      </div>
    </div>
  );
}
