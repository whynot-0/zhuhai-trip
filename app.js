/**
 * 珠海航展与澳门周末计划 - 交互驱动脚本
 * 遵循 Google Gemini Design 规范的丝滑体验
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Tab 切换控制器
  const tabButtons = document.querySelectorAll('.tab-btn');
  const contentSections = document.querySelectorAll('.content-section');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');

      // 更新按钮状态
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // 更新内容区展示
      contentSections.forEach(section => {
        section.classList.remove('active');
        if (section.id === targetId) {
          section.classList.add('active');
        }
      });

      // 滚动平滑回弹到 Tab 下方，如果页面偏低
      const tabPos = document.querySelector('.tab-island').getBoundingClientRect();
      if (tabPos.top < 0) {
        window.scrollTo({
          top: window.scrollY + tabPos.top - 20,
          behavior: 'smooth'
        });
      }
    });
  });

  // 2. 航展亮点展区分组过滤 (Exhibit Filter)
  const filterPills = document.querySelectorAll('.filter-pill');
  const exhibitCards = document.querySelectorAll('.exhibit-card');

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const filterType = pill.getAttribute('data-filter');

      exhibitCards.forEach(card => {
        if (filterType === 'all' || card.getAttribute('data-cat') === filterType) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
    });
  });

  // 3. 打印/导出功能
  const printBtn = document.getElementById('btn-print');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // 4. KML 地标文件下载响应
  const kmlBtn = document.getElementById('btn-kml');
  if (kmlBtn) {
    kmlBtn.addEventListener('click', () => {
      window.location.href = './trip.kml';
    });
  }
});
