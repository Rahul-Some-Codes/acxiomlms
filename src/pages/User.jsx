import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, Toaster } from 'react-hot-toast';
import './User.css';

const User = () => {
    const navigate = useNavigate();
    const userName = localStorage.getItem('user_name') || 'Student';
    
    // Workflow Active View State
    const [activeTab, setActiveTab] = useState('book-avail');
    
    // Mock Book Data for Search Grid Simulation
    const mockBooks = [
        { id: 'B001', title: 'Introduction to React & Redux', author: 'Dan Abramov', available: true },
        { id: 'B002', title: 'Cracking the Coding Interview', author: 'Gayle Laakmann', available: true },
        { id: 'B003', title: 'Data Structures & Algorithms', author: 'Robert Lafore', available: false },
        { id: 'B004', title: 'Head First Java, 3rd Edition', author: 'Kathy Sierra', available: true }
    ];

    // Form States
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredBooks, setFilteredBooks] = useState(mockBooks);
    const [selectedBookId, setSelectedBookId] = useState('');
    
    const [issueData, setFormData] = useState({ issueDate: '', returnDate: '' });
    const [returnSerial, setReturnSerial] = useState('');
    const [fineAmount, setFineAmount] = useState(20); // Default dynamic fine demo string

    const handleSearch = (e) => {
        e.preventDefault();
        const results = mockBooks.filter(book => 
            book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            book.id.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredBooks(results);
        toast.success(`Found ${results.length} resources matching parameters.`);
    };

    const handleIssueBook = (e) => {
        e.preventDefault();
        if (!selectedBookId) {
            toast.error("Please select a target book via the selection matrix first!");
            return;
        }
        toast.success(`Book ${selectedBookId} requested successfully! Pending verification token. 📤`);
        setFormData({ issueDate: '', returnDate: '' });
    };

    const handleReturnBook = (e) => {
        e.preventDefault();
        toast.success(`Asset Serial ${returnSerial} processed into safe returning queue. 📥`);
        setReturnSerial('');
    };

    // 💳 RAZORPAY FRONTEND GATEWAY INTEGRATION
    const handleRazorpayPayment = () => {
        if (fineAmount <= 0) {
            toast.error("No pending fines detected on your profile registry.");
            return;
        }

        const options = {
            key: "rzp_test_SNauETllUleKWJ", // Replace with your temporary Razorpay Test API Key
            amount: fineAmount * 100, // Amount converted into Paisa denomination
            currency: "INR",
            name: "LMS_AXCION Library",
            description: "Instant Clearance of Library Fine Balance",
            image: "https://cdn-icons-png.flaticon.com/512/2232/2232688.png",
            handler: function (response) {
                toast.success(`Payment Cleared! Transaction Token: ${response.razorpay_payment_id} 🎉`);
                setFineAmount(0); // Instantly clear local balance interface representation
            },
            prefill: {
                name: userName,
                email: "student.lms@axcion.com",
                contact: "7765954194"
            },
            theme: {
                color: "#0284c7"
            }
        };

        try {
            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (err) {
            toast.error("Razorpay script missing. Confirm script tags are injected into index.html.");
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        toast.success("Session dropped. Returning to entry door.");
        setTimeout(() => navigate('/login'), 800);
    };

    return (
        <div className="user-dashboard-container">
            <Toaster position="top-right" reverseOrder={false} />
            
            {/* 👨‍🎓 LEFT SIDEBAR MENU PANEL */}
            <aside className="user-sidebar">
                <div className="sidebar-brand">
                    <h3>LMS Student 📚</h3>
                    <p>Welcome back, {userName}</p>
                </div>
                
                <nav className="sidebar-menu">
                    {/* SECTION 1: REPORTS LOOKUP */}
                    <div className="menu-section">
                        <span className="section-title">Reports Menu</span>
                        <ul>
                            <li className={activeTab === 'book-avail' ? 'active' : ''} onClick={() => setActiveTab('book-avail')}>
                                🔍 Is Book Available?
                            </li>
                        </ul>
                    </div>

                    {/* SECTION 2: TRANSACTION FLOW MATRIX */}
                    <div className="menu-section">
                        <span className="section-title">Transactions Menu</span>
                        <ul>
                            <li className={activeTab === 'issue-book' ? 'active' : ''} onClick={() => setActiveTab('issue-book')}>
                                📤 Issue Book Form
                            </li>
                            <li className={activeTab === 'return-book' ? 'active' : ''} onClick={() => setActiveTab('return-book')}>
                                📥 Return Book Form
                            </li>
                            <li className={activeTab === 'pay-fine' ? 'active' : ''} onClick={() => setActiveTab('pay-fine')}>
                                💳 Pay Fine Balance
                            </li>
                        </ul>
                    </div>
                </nav>

                <button className="sidebar-logout-btn" onClick={handleLogout}>🚪 Quit Portal</button>
            </aside>

            {/* 🖥️ MAIN CONTROL WORKSPACE AREA */}
            <main className="user-main-content">
                <header className="content-header">
                    <h2>Student Self Service Hub Workspace</h2>
                    <span className="badge-user">User Account Active</span>
                </header>

                <div className="workspace-card">
                    
                    {/* 1. IS BOOK AVAILABLE INTERFACE GRID */}
                    {activeTab === 'book-avail' && (
                        <div className="fade-in">
                            <h3>🔍 Check Book Asset Availability</h3>
                            <p className="tab-desc">Search via partial string name matching or direct ID indexing strings.</p>
                            
                            <form onSubmit={handleSearch} className="user-search-form">
                                <input 
                                    type="text" 
                                    placeholder="Enter Book Title or Serial Code..." 
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="user-input search-box"
                                />
                                <button type="submit" className="action-btn-search">Search Inventory</button>
                            </form>

                            <table className="user-data-table">
                                <thead>
                                    <tr>
                                        <th>Select</th>
                                        <th>Asset Code</th>
                                        <th>Book Title</th>
                                        <th>Author Signature</th>
                                        <th>Status Indicator</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredBooks.map((book) => (
                                        <tr key={book.id}>
                                            <td>
                                                <input 
                                                    type="radio" 
                                                    name="selectedBookRadio" 
                                                    value={book.id}
                                                    disabled={!book.available}
                                                    checked={selectedBookId === book.id}
                                                    onChange={() => setSelectedBookId(book.id)}
                                                />
                                            </td>
                                            <td><strong>{book.id}</strong></td>
                                            <td>{book.title}</td>
                                            <td>{book.author}</td>
                                            <td>
                                                <span className={`status-badge ${book.available ? 'instock' : 'empty'}`}>
                                                    {book.available ? 'Available' : 'Issued'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {selectedBookId && (
                                <div className="selection-toast-banner">
                                    🎯 Selected Asset Reference: <strong>{selectedBookId}</strong>. You can now toggle the Issue Form section!
                                </div>
                            )}
                        </div>
                    )}

                    {/* 2. ISSUE BOOK CONTROL INTERFACE */}
                    {activeTab === 'issue-book' && (
                        <div className="fade-in">
                            <h3>📤 Process Digital Resource Issue</h3>
                            <p className="tab-desc">Attach specific transaction timelines into target selection grids.</p>
                            
                            <div className="form-wrapper-block">
                                <div className="selection-status-indicator">
                                    Current Lock Target ID: <span>{selectedBookId || 'None Selected (Return to search matrix)'}</span>
                                </div>
                                <form onSubmit={handleIssueBook} className="vertical-lms-form">
                                    <div className="form-group-box">
                                        <label>Issue Commencement Date</label>
                                        <input 
                                            type="date" 
                                            required 
                                            className="user-input"
                                            value={issueData.issueDate}
                                            onChange={(e) => setFormData({...issueData, issueDate: e.target.value})}
                                        />
                                    </div>
                                    <div className="form-group-box">
                                        <label>Target Return Timeline Deadline</label>
                                        <input 
                                            type="date" 
                                            required 
                                            className="user-input"
                                            value={issueData.returnDate}
                                            onChange={(e) => setFormData({...issueData, returnDate: e.target.value})}
                                        />
                                    </div>
                                    <button type="submit" className="action-btn-submit" disabled={!selectedBookId}>
                                        Confirm Issue Protocol
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}

                    {/* 3. RETURN BOOK CONTROL INTERFACE */}
                    {activeTab === 'return-book' && (
                        <div className="fade-in">
                            <h3>📥 Return Outstanding Library Materials</h3>
                            <p className="tab-desc">Drop serial barcode assets straight back into repository records processing pools.</p>
                            
                            <form onSubmit={handleReturnBook} className="vertical-lms-form inline-box-layout">
                                <div className="form-group-box">
                                    <label>Resource Barcode / Unique Serial Number</label>
                                    <input 
                                        type="text" 
                                        placeholder="e.g. B001" 
                                        required 
                                        value={returnSerial}
                                        onChange={(e) => setReturnSerial(e.target.value)}
                                        className="user-input"
                                    />
                                </div>
                                <button type="submit" className="action-btn-submit alert-color">
                                    Submit Return Handshake
                                </button>
                            </form>
                        </div>
                    )}

                    {/* 4. PAY FINE INTERFACE (INTEGRATED WITH RAZORPAY) */}
                    {activeTab === 'pay-fine' && (
                        <div className="fade-in">
                            <h3>💳 Clear Overdue Financial Overheads</h3>
                            <p className="tab-desc">Instant clearance mechanics via dynamic securely simulated Razorpay parameters APIs.</p>
                            
                            <div className="fine-invoice-card">
                                <span className="invoice-label">Total Unpaid Penalty Dues</span>
                                <div className="invoice-price">₹{fineAmount}.00</div>
                                <p className="invoice-notified">Timeline delay counts triggered against individual structural deadlines rules profile logs.</p>
                                
                                <button 
                                    onClick={handleRazorpayPayment} 
                                    className="razorpay-trigger-btn"
                                    disabled={fineAmount === 0}
                                >
                                    {fineAmount === 0 ? "Account Clear! No Claims Pending" : "Pay Fine Instantly via Razorpay"}
                                </button>
                            </div>
                        </div>
                    )}

                </div>
            </main>
        </div>
    );
};

export default User;