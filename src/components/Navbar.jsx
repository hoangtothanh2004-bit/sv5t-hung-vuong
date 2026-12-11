import React, { useEffect } from 'react';
import { 
  Award, 
  GraduationCap, 
  Users, 
  Settings, 
  Moon, 
  Sun, 
  FileText, 
  LogOut,
  RefreshCw,
  Menu,
  X,
  Star,
  ChevronRight,
  UserCheck
} from 'lucide-react';

import logoTruong from '../assets/logo-truong.png';
import logoHoiSinhVien from '../assets/logo-hoisinhvien.png';
import { DEFAULT_AVATAR } from '../utils/avatar';
import { CATEGORIES } from '../data/criteriaData';

export default function Navbar({ 
  currentUser, 
  onLogout,
  activeTab, 
  setActiveTab, 
  darkMode, 
  setDarkMode,
  onOpenSync,
  selectedCategory,
  onSelectCategory,
  isDrawerOpen,
  setIsDrawerOpen
}) {
  useEffect(() => {
    if (!isDrawerOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, setIsDrawerOpen]);

  const getCategoryIcon = (catId) => {
    if (catId === 'tt5t') return <Users size={18} />;
    if (catId === 'stg') return <Star size={18} />;
    return <Award size={18} />;
  };

  const handleChooseCategory = (catId) => {
    if (onSelectCategory) {
      onSelectCategory(catId);
    }
    setIsDrawerOpen(false);
  };

  const handleChooseTab = (tabId, resetCategory = false) => {
    if (resetCategory && onSelectCategory && currentUser.role === 'student') {
      onSelectCategory(null);
    }
    setActiveTab(tabId);
    setIsDrawerOpen(false);
  };

  return (
    <>
    <header className="navbar">
      <div className="navbar-container">
        {/* Top Header Row (Hamburger, Logo, Title & User Controls) */}
        <div className="navbar-top-bar">
          
          {/* Brand & Logos + Top-left Hamburger Menu Button */}
          <div className="brand-section">
            <button
              type="button"
              className="btn-hamburger-menu"
              onClick={() => setIsDrawerOpen(!isDrawerOpen)}
              aria-label="Mở menu lựa chọn xét chọn danh hiệu"
              aria-expanded={isDrawerOpen}
              title="Lựa chọn xét chọn danh hiệu"
            >
              <Menu size={20} />
            </button>

            {/* Brand Logos: Logo Trường và Logo Hội Sinh viên */}
            <div 
              className="brand-logos"
              onClick={() => {
                if (currentUser.role === 'student' && onSelectCategory) {
                  onSelectCategory(null);
                  setActiveTab('student_standards');
                }
              }}
              style={{ cursor: currentUser.role === 'student' ? 'pointer' : 'default' }}
            >
              {/* Logo Trường Đại học Hùng Vương */}
              <div className="logo-badge logo-badge-school" title="Trường Đại học Hùng Vương">
                <img 
                  src={logoTruong} 
                  alt="Logo Trường Đại học Hùng Vương" 
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = './logo-truong.png'; }}
                />
              </div>

              {/* Logo Hội Sinh Viên */}
              <div className="logo-badge" title="Hội Sinh viên Việt Nam - HVU">
                <img 
                  src={logoHoiSinhVien} 
                  alt="Logo Hội Sinh viên Việt Nam" 
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = './logo-hoisinhvien.png'; }}
                />
              </div>
            </div>

            {/* Brand Text: HỘI SINH VIÊN TRƯỜNG ĐẠI HỌC HÙNG VƯƠNG */}
            <div className="brand-text-desktop">
              <span className="brand-title" style={{ fontSize: '1.05rem', letterSpacing: '0.01em' }}>
                HỘI SINH VIÊN TRƯỜNG ĐẠI HỌC HÙNG VƯƠNG
              </span>
            </div>

            {/* Mobile Compact Brand Text (2 crisp lines, no truncation) */}
            <div className="brand-text-mobile">
              <span className="brand-mobile-org">HỘI SINH VIÊN</span>
              <span className="brand-mobile-title">ĐH HÙNG VƯƠNG</span>
            </div>
          </div>

          {/* Desktop Inline Navigation Tabs */}
          <nav className="nav-menu-desktop">
            {currentUser.role === 'teacher' && (
              <>
                <button 
                  className={`nav-tab-btn ${activeTab === 'teacher_review' ? 'active' : ''}`}
                  onClick={() => setActiveTab('teacher_review')}
                >
                  <Users size={16} />
                  <span>Thẩm định hồ sơ</span>
                </button>
                <button 
                  className={`nav-tab-btn ${activeTab === 'teacher_analytics' ? 'active' : ''}`}
                  onClick={() => setActiveTab('teacher_analytics')}
                >
                  <Award size={16} />
                  <span>Báo cáo thống kê</span>
                </button>
              </>
            )}

            {currentUser.role === 'student' && (
              <>
                <button 
                  className={`nav-tab-btn ${activeTab === 'student_standards' ? 'active' : ''}`}
                  onClick={() => setActiveTab('student_standards')}
                >
                  <GraduationCap size={16} />
                  <span>Hồ sơ xét chọn danh hiệu</span>
                </button>
                <button 
                  className={`nav-tab-btn ${activeTab === 'student_profile' ? 'active' : ''}`}
                  onClick={() => setActiveTab('student_profile')}
                >
                  <FileText size={16} />
                  <span>Thông tin cá nhân</span>
                </button>
              </>
            )}

            {currentUser.role === 'admin' && (
              <>
                <button 
                  className={`nav-tab-btn ${activeTab === 'admin_dashboard' ? 'active' : ''}`}
                  onClick={() => setActiveTab('admin_dashboard')}
                >
                  <Settings size={16} />
                  <span>Cấu hình xét chọn</span>
                </button>
                <button 
                  className={`nav-tab-btn ${activeTab === 'teacher_review' ? 'active' : ''}`}
                  onClick={() => setActiveTab('teacher_review')}
                >
                  <Users size={16} />
                  <span>Danh sách hồ sơ</span>
                </button>
              </>
            )}
          </nav>

          {/* Right side controls: Theme toggle, User badge & Logout */}
          <div className="nav-controls">
            {/* Quick theme toggle */}
            <button 
              className="btn-theme-toggle" 
              onClick={() => setDarkMode(!darkMode)}
              title={darkMode ? "Chuyển sang giao diện Sáng" : "Chuyển sang giao diện Tối"}
            >
              {darkMode ? <Sun size={17} color="#f59e0b" /> : <Moon size={17} color="#005baa" />}
            </button>

            {/* Quick device sync button */}
            {onOpenSync && (
              <button 
                className="btn-theme-toggle" 
                onClick={onOpenSync}
                title="Đồng bộ dữ liệu thiết bị (Chuyển giữa Máy tính - Điện thoại)"
                style={{ color: 'var(--primary)' }}
              >
                <RefreshCw size={16} />
              </button>
            )}

            {/* User profile info */}
            <div className="user-profile-wrap">
              <div className="user-text-box">
                <span className="user-name-text">
                  {currentUser.name}
                </span>
                <span className={`user-role-badge role-${currentUser.role}`}>
                  {currentUser.role === 'teacher' && '👨‍🏫 Giảng viên'}
                  {currentUser.role === 'student' && '🎓 Sinh viên'}
                  {currentUser.role === 'admin' && '⚙️ Quản trị viên'}
                </span>
              </div>

              <img 
                src={currentUser.avatar || DEFAULT_AVATAR} 
                alt="Avatar"
                className="user-avatar-badge"
              />

              {/* Logout Button */}
              <button 
                className="btn-logout-nav"
                onClick={onLogout}
                title="Đăng xuất"
              >
                <LogOut size={16} />
                <span className="logout-label">Đăng xuất</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Horizontal Scrollable Tab Bar (Only visible on mobile) */}
        <nav className="nav-menu-mobile">
          {currentUser.role === 'teacher' && (
            <>
              <button 
                className={`mobile-tab-pill ${activeTab === 'teacher_review' ? 'active' : ''}`}
                onClick={() => setActiveTab('teacher_review')}
              >
                <Users size={15} />
                <span>Thẩm định hồ sơ</span>
              </button>
              <button 
                className={`mobile-tab-pill ${activeTab === 'teacher_analytics' ? 'active' : ''}`}
                onClick={() => setActiveTab('teacher_analytics')}
              >
                <Award size={15} />
                <span>Báo cáo thống kê</span>
              </button>
            </>
          )}

          {currentUser.role === 'student' && (
            <>
              <button 
                className={`mobile-tab-pill ${activeTab === 'student_standards' ? 'active' : ''}`}
                onClick={() => setActiveTab('student_standards')}
              >
                <GraduationCap size={15} />
                <span>Hồ sơ xét chọn danh hiệu</span>
              </button>
              <button 
                className={`mobile-tab-pill ${activeTab === 'student_profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('student_profile')}
              >
                <FileText size={15} />
                <span>Thông tin cá nhân</span>
              </button>
            </>
          )}

          {currentUser.role === 'admin' && (
            <>
              <button 
                className={`mobile-tab-pill ${activeTab === 'admin_dashboard' ? 'active' : ''}`}
                onClick={() => setActiveTab('admin_dashboard')}
              >
                <Settings size={15} />
                <span>Cấu hình đợt xét chọn</span>
              </button>
              <button 
                className={`mobile-tab-pill ${activeTab === 'teacher_review' ? 'active' : ''}`}
                onClick={() => setActiveTab('teacher_review')}
              >
                <Users size={15} />
                <span>Toàn bộ danh sách</span>
              </button>
            </>
          )}
        </nav>
      </div>
    </header>

    {/* Slide-out Navigation Drawer from Top-Left Hamburger Menu */}
    {isDrawerOpen && (
      <div 
        className="nav-drawer-backdrop" 
        onClick={() => setIsDrawerOpen(false)}
        role="presentation"
      >
        <aside 
          className="nav-drawer"
          onClick={(e) => e.stopPropagation()}
          aria-label="Menu lựa chọn xét chọn danh hiệu"
        >
          <div className="nav-drawer-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
              <div className="logo-badge" style={{ width: '34px', height: '34px' }}>
                <img src={logoHoiSinhVien} alt="Logo Hội Sinh viên" />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.68rem', fontWeight: '800', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Đại học Hùng Vương
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: '800', color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Hội Sinh viên trường
                </div>
              </div>
            </div>
            <button
              type="button"
              className="nav-drawer-close"
              onClick={() => setIsDrawerOpen(false)}
              aria-label="Đóng menu"
            >
              <X size={18} />
            </button>
          </div>

          <div className="nav-drawer-user">
            <img
              src={currentUser.avatar || DEFAULT_AVATAR}
              alt={currentUser.name}
              className="user-avatar-badge"
              style={{ width: '40px', height: '40px' }}
            />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: '0.9rem', fontWeight: '800', color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {currentUser.name}
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {currentUser.email}
              </div>
            </div>
          </div>

          <div className="nav-drawer-body">
            <div className="nav-drawer-section-label">
              Lựa chọn xét chọn danh hiệu
            </div>

            <div className="nav-drawer-list">
              {CATEGORIES.map((cat) => {
                const isCategoryActive =
                  selectedCategory === cat.id &&
                  (currentUser.role === 'student'
                    ? activeTab === 'student_standards'
                    : activeTab === 'teacher_review');

                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`nav-drawer-item ${isCategoryActive ? 'active' : ''}`}
                    onClick={() => handleChooseCategory(cat.id)}
                  >
                    <span className="nav-drawer-item-icon">
                      {getCategoryIcon(cat.id)}
                    </span>
                    <span className="nav-drawer-item-text">
                      <span className="nav-drawer-item-title">{cat.name}</span>
                      <span className="nav-drawer-item-desc">{cat.desc}</span>
                    </span>
                    <ChevronRight size={16} className="nav-drawer-item-arrow" />
                  </button>
                );
              })}
            </div>

            <div className="nav-drawer-divider" />

            <div className="nav-drawer-section-label">
              Thông tin & điều hướng
            </div>

            <div className="nav-drawer-list">
              {currentUser.role === 'student' && (
                <>
                  <button
                    type="button"
                    className={`nav-drawer-item ${activeTab === 'student_standards' && !selectedCategory ? 'active' : ''}`}
                    onClick={() => handleChooseTab('student_standards', true)}
                  >
                    <span className="nav-drawer-item-icon">
                      <UserCheck size={18} />
                    </span>
                    <span className="nav-drawer-item-text">
                      <span className="nav-drawer-item-title">Thông tin sinh viên (Trang đầu)</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    className={`nav-drawer-item ${activeTab === 'student_profile' ? 'active' : ''}`}
                    onClick={() => handleChooseTab('student_profile', false)}
                  >
                    <span className="nav-drawer-item-icon">
                      <FileText size={18} />
                    </span>
                    <span className="nav-drawer-item-text">
                      <span className="nav-drawer-item-title">Chỉnh sửa thông tin cá nhân</span>
                    </span>
                  </button>
                </>
              )}

              {currentUser.role === 'teacher' && (
                <>
                  <button
                    type="button"
                    className={`nav-drawer-item ${activeTab === 'teacher_review' ? 'active' : ''}`}
                    onClick={() => handleChooseTab('teacher_review')}
                  >
                    <span className="nav-drawer-item-icon">
                      <Users size={18} />
                    </span>
                    <span className="nav-drawer-item-text">
                      <span className="nav-drawer-item-title">Thẩm định hồ sơ</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    className={`nav-drawer-item ${activeTab === 'teacher_analytics' ? 'active' : ''}`}
                    onClick={() => handleChooseTab('teacher_analytics')}
                  >
                    <span className="nav-drawer-item-icon">
                      <Award size={18} />
                    </span>
                    <span className="nav-drawer-item-text">
                      <span className="nav-drawer-item-title">Báo cáo thống kê</span>
                    </span>
                  </button>
                </>
              )}

              {currentUser.role === 'admin' && (
                <>
                  <button
                    type="button"
                    className={`nav-drawer-item ${activeTab === 'admin_dashboard' ? 'active' : ''}`}
                    onClick={() => handleChooseTab('admin_dashboard')}
                  >
                    <span className="nav-drawer-item-icon">
                      <Settings size={18} />
                    </span>
                    <span className="nav-drawer-item-text">
                      <span className="nav-drawer-item-title">Cấu hình xét chọn</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    className={`nav-drawer-item ${activeTab === 'teacher_review' ? 'active' : ''}`}
                    onClick={() => handleChooseTab('teacher_review')}
                  >
                    <span className="nav-drawer-item-icon">
                      <Users size={18} />
                    </span>
                    <span className="nav-drawer-item-text">
                      <span className="nav-drawer-item-title">Danh sách hồ sơ</span>
                    </span>
                  </button>
                </>
              )}
            </div>
          </div>
        </aside>
      </div>
    )}
    </>
  );
}
