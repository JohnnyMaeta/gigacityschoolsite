document.addEventListener('DOMContentLoaded', () => {
  // 1. デモ警告バナーの閉じる機能
  const closeBtn = document.querySelector('.close-banner');
  const banner = document.querySelector('.demo-warning-banner');
  
  if (closeBtn && banner) {
    closeBtn.addEventListener('click', () => {
      banner.style.display = 'none';
      // 閉じた状態をセッションストレージに保存（同一セッション内での遷移で何度も出ないようにする）
      sessionStorage.setItem('demoBannerClosed', 'true');
    });
    
    // セッションストレージを確認して非表示にする
    if (sessionStorage.getItem('demoBannerClosed') === 'true') {
      banner.style.display = 'none';
    }
  }

  // 2. ナビゲーションリンクのアクティブ化
  const navLinks = document.querySelectorAll('nav a');
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentPath) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});
