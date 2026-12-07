// 移动端菜单切换
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });

    // 点击链接后自动关闭菜单
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }

  // 作品页简单筛选
  const filterTags = document.querySelectorAll('#filter-tags .tag');
  const workCards = document.querySelectorAll('#works-container .work-card');

  if (filterTags.length > 0) {
    filterTags.forEach(function (tag) {
      tag.addEventListener('click', function () {
        const filter = this.getAttribute('data-filter');

        // 更新标签样式
        filterTags.forEach(function (t) {
          t.style.background = '';
          t.style.color = '';
        });
        this.style.background = 'var(--primary)';
        this.style.color = '#fff';

        // 筛选卡片
        workCards.forEach(function (card) {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }
});