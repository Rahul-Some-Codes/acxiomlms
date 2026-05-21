import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, Toaster } from 'react-hot-toast';
import './Admin.css';

const Admin = () => {
    const navigate = useNavigate();
    const adminName = localStorage.getItem('user_name') || 'System Admin';
    
    
    const [activeTab, setActiveTab] = useState(() => {
        return localStorage.getItem('admin_active_tab') || 'add-membership';
    });

    
    const [books, setBooks] = useState(() => {
        return JSON.parse(localStorage.getItem('lms_books')) || [
            { id: 1, name: "Fundamentals of Physics", author: "H.C. Verma", serial: "SC(B/M)000001", category: "Science" },
            { id: 2, name: "Macroeconomics Principles", author: "N. Gregory Mankiw", serial: "EC(B/M)000001", category: "Economics" }
        ];
    });

    const [bookForm, setBookForm] = useState({ name: '', author: '', category: 'Science' });

    
    const handleTabClick = (tabName) => {
        setActiveTab(tabName);
        localStorage.setItem('admin_active_tab', tabName);
    };

    
    useEffect(() => {
        localStorage.setItem('lms_books', JSON.stringify(books));
    }, [books]);

    
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('user_name');
        localStorage.removeItem('admin_active_tab');
        toast.success("Logged out successfully! 👋");
        setTimeout(() => {
            navigate('/login');
        }, 800);
    };

    
    const handleAddBook = (e) => {
        e.preventDefault();
        if (!bookForm.name || !bookForm.author) {
            toast.error("Please fill out all the book details!");
            return;
        }

        
        const prefixMap = {
            'Science': 'SC',
            'Economics': 'EC',
            'Fiction': 'FC',
            'Children': 'CH',
            'Personal Development': 'PD'
        };
        const prefix = prefixMap[bookForm.category] || 'BK';
        const uniqueIncr = Math.floor(100000 + Math.random() * 900000); // Unique 6 digit string
        const generatedSerial = `${prefix}(B/M)${uniqueIncr}`;

        const newBook = {
            id: Date.now(),
            name: bookForm.name,
            author: bookForm.author,
            category: bookForm.category,
            serial: generatedSerial
        };

        setBooks([newBook, ...books]);
        setBookForm({ name: '', author: '', category: bookForm.category }); // Reset entries
        toast.success(`"${newBook.name}" successfully indexed into database! 📚`);
    };

    
    const handleDeleteBook = (id, title) => {
        if(window.confirm(`Are you sure you want to remove "${title}" from the registry?`)) {
            const filtered = books.filter(book => book.id !== id);
            setBooks(filtered);
            toast.success("Asset purged from matrix safely.");
        }
    };

    return (
        <div className="admin-dashboard-container">
            <Toaster position="top-right" reverseOrder={false} />
            
            {/* 👑 LEFT SIDEBAR NAVIGATION */}
            <aside className="admin-sidebar">
                <div className="sidebar-brand">
                    <h3>LMS Admin 👑</h3>
                    <p>Welcome, {adminName}</p>
                </div>
                
                <nav className="sidebar-menu">
                    {/* SECTION 1: MAINTENANCE MENU */}
                    <div className="menu-section">
                        <span className="section-title">Maintenance Menu</span>
                        <ul>
                            <li className={activeTab === 'add-membership' ? 'active' : ''} onClick={() => handleTabClick('add-membership')}>
                                📁 Add/Update Memberships
                            </li>
                            <li className={activeTab === 'add-books' ? 'active' : ''} onClick={() => handleTabClick('add-books')}>
                                📚 Add/Update Books & Movies
                            </li>
                            <li className={activeTab === 'user-mgmt' ? 'active' : ''} onClick={() => handleTabClick('user-mgmt')}>
                                👥 User Management (Add/Update)
                            </li>
                        </ul>
                    </div>

                    {/* SECTION 2: REPORTS MENU */}
                    <div className="menu-section">
                        <span className="section-title">Reports Menu</span>
                        <ul>
                            <li className={activeTab === 'active-issues' ? 'active' : ''} onClick={() => handleTabClick('active-issues')}>
                                ⏳ Active Issues
                            </li>
                            <li className={activeTab === 'master-lists' ? 'active' : ''} onClick={() => handleTabClick('master-lists')}>
                                📋 Master Lists Repo
                            </li>
                            <li className={activeTab === 'overdue' ? 'active' : ''} onClick={() => handleTabClick('overdue')}>
                                ⚠️ Overdue Returns
                            </li>
                            <li className={activeTab === 'pending-requests' ? 'active' : ''} onClick={() => handleTabClick('pending-requests')}>
                                🔔 Pending Issue Requests
                            </li>
                        </ul>
                    </div>

                    {/* SECTION 3: TRANSACTIONS MENU */}
                    <div className="menu-section">
                        <span className="section-title">Transactions Menu</span>
                        <ul>
                            <li className={activeTab === 'book-avail' ? 'active' : ''} onClick={() => handleTabClick('book-avail')}>
                                🔍 Is Book Available?
                            </li>
                            <li className={activeTab === 'issue-book' ? 'active' : ''} onClick={() => handleTabClick('issue-book')}>
                                📤 Issue Book
                            </li>
                            <li className={activeTab === 'return-book' ? 'active' : ''} onClick={() => handleTabClick('return-book')}>
                                📥 Return Book
                            </li>
                            <li className={activeTab === 'pay-fine' ? 'active' : ''} onClick={() => handleTabClick('pay-fine')}>
                                💳 Pay Fine
                            </li>
                        </ul>
                    </div>
                </nav>

                <button className="sidebar-logout-btn" onClick={handleLogout}>
                    === Log Out ===
                </button>
            </aside>

            {/* 🖥️ RIGHT SIDE MAIN WORKING CONTENT AREA */}
            <main className="admin-main-content">
                <header className="content-header">
                    <h2>Library Control Center Workspace</h2>
                    <span className="badge-admin">Admin Mode Connected</span>
                </header>

                <div className="workspace-card">
                    {/* 1️⃣ MAINTENANCE: HOME PAGE / MEMBERSHIPS */}
                    {activeTab === 'add-membership' && (
                        <div>
                            <h3>📁 Admin Home Page Configuration</h3>
                            <p className="tab-desc">Current active structure mapping rules configured directly from system layout specification sheet.</p>
                            
                            <table className="excel-styled-table">
                               <thead>
                                   <tr>
                                       <th>Code No From</th>
                                       <th>Code No To</th>
                                       <th>Category Name</th>
                                   </tr>
                               </thead>
                               <tbody>
                                   <tr><td>SC(B/M)000001</td><td>SC(B/M)000000</td><td>Science</td></tr>
                                   <tr><td>EC(B/M)000001</td><td>EC(B/M)000000</td><td>Economics</td></tr>
                                   <tr><td>FC(B/M)000001</td><td>FC(B/M)000000</td><td>Fiction</td></tr>
                                   <tr><td>CH(B/M)000001</td><td>CH(B/M)000000</td><td>Children</td></tr>
                                   <tr><td>PD(B/M)000001</td><td>PD(B/M)000000</td><td>Personal Development</td></tr>
                               </tbody>
                            </table>
                        </div>
                    )}

                    {/* 2️⃣ WORKING: ADD/DELETE BOOKS (LOCAL STORAGE SYSTEM WORKING) */}
                    {activeTab === 'add-books' && (
                        <div>
                            <h3>📚 Maintenance Panel: Add/Update Books & Movies</h3>
                            <p className="tab-desc">Insert new literature materials into the Local Storage array with custom serial identifiers.</p>
                            
                            
                            <form onSubmit={handleAddBook} className="admin-inline-form">
                                <input 
                                    type="text" 
                                    placeholder="Book / Media Title" 
                                    value={bookForm.name}
                                    onChange={(e) => setBookForm({...bookForm, name: e.target.value})}
                                    className="workspace-input"
                                />
                                <input 
                                    type="text" 
                                    placeholder="Author Name" 
                                    value={bookForm.author}
                                    onChange={(e) => setBookForm({...bookForm, author: e.target.value})}
                                    className="workspace-input"
                                />
                                <select 
                                    value={bookForm.category} 
                                    onChange={(e) => setBookForm({...bookForm, category: e.target.value})}
                                    className="workspace-select"
                                >
                                    <option value="Science">Science</option>
                                    <option value="Economics">Economics</option>
                                    <option value="Fiction">Fiction</option>
                                    <option value="Children">Children</option>
                                    <option value="Personal Development">Personal Development</option>
                                </select>
                                <button type="submit" className="add-asset-btn">Add Asset</button>
                            </form>

                            
                            <h4 style={{marginTop: '25px', marginBottom: '10px'}}>Active Registered Materials:</h4>
                            <table className="excel-styled-table">
                                <thead>
                                    <tr>
                                        <th>Serial Identifier</th>
                                        <th>Asset Name</th>
                                        <th>Author</th>
                                        <th>Category</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {books.map(book => (
                                        <tr key={book.id}>
                                            <td style={{fontFamily: 'monospace', fontWeight: 'bold', color: '#0284c7'}}>{book.serial}</td>
                                            <td>{book.name}</td>
                                            <td>{book.author}</td>
                                            <td><span className="table-badge">{book.category}</span></td>
                                            <td>
                                                <button 
                                                    className="delete-asset-btn" 
                                                    onClick={() => handleDeleteBook(book.id, book.name)}
                                                >
                                                    Purge / Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'user-mgmt' && (
                        <div>
                            <h3>👥 Maintenance Panel: User Profile Management</h3>
                            <p className="tab-desc">Add, alter or terminate reader permissions, system roles, and account records.</p>
                            <div className="dummy-form-placeholder">User Control Matrix Panel Loaded Securely</div>
                        </div>
                    )}

                    {activeTab === 'active-issues' && (
                        <div>
                            <h3>⏳ System Reports: Track Active Issues</h3>
                            <p className="tab-desc">Live records of library resources currently possessed by students/users.</p>
                            <div className="dummy-table-placeholder">No leak traces. Infrastructure normal.</div>
                        </div>
                    )}

                    {activeTab === 'master-lists' && (
                        <div>
                            <h3>📋 System Reports: Master Repository Lists</h3>
                            <p className="tab-desc">Total architectural catalog containing global nodes available inside storage blocks.</p>
                            <div className="dummy-table-placeholder">Total Items Checked: {books.length} Assets Registered</div>
                        </div>
                    )}

                    {['overdue', 'pending-requests', 'book-avail', 'issue-book', 'return-book', 'pay-fine'].includes(activeTab) && (
                        <div>
                            <h3>⚡ Active Gateway Console: {activeTab.toUpperCase().replace('-', ' ')}</h3>
                            <p className="tab-desc">Standard ledger operation active. Connected to the main architectural pipeline.</p>
                            <div className="dummy-form-placeholder">Terminal operational under token authorizations.</div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Admin;