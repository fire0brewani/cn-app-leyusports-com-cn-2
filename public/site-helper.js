const config = {
  siteUrl: 'https://cn-app-leyusports.com.cn',
  keyword: '乐鱼体育',
  introText: '欢迎访问乐鱼体育，获取最新体育资讯与互动体验',
  badgeText: '热门',
  cardTitle: '页面提示',
  cardDesc: '本页提供乐鱼体育相关内容，点击徽章可查看详情。'
};

function createBadge(text) {
  const badge = document.createElement('span');
  badge.className = 'keyword-badge';
  badge.textContent = text;
  badge.style.cssText = 'display:inline-block;background:#ff6b35;color:#fff;padding:4px 12px;border-radius:16px;font-size:14px;font-weight:bold;margin:6px;cursor:pointer;';
  badge.addEventListener('click', () => {
    showAccessHint(config.siteUrl);
  });
  return badge;
}

function createCard(title, description) {
  const card = document.createElement('div');
  card.className = 'info-card';
  card.style.cssText = 'border:1px solid #e0e0e0;border-radius:12px;padding:20px;margin:16px 0;background:#fafafa;box-shadow:0 2px 8px rgba(0,0,0,0.06);';
  const titleEl = document.createElement('h3');
  titleEl.textContent = title;
  titleEl.style.cssText = 'margin:0 0 10px 0;font-size:18px;color:#333;';
  const descEl = document.createElement('p');
  descEl.textContent = description;
  descEl.style.cssText = 'margin:0;color:#555;line-height:1.6;';
  card.appendChild(titleEl);
  card.appendChild(descEl);
  return card;
}

function showAccessHint(url) {
  const existing = document.getElementById('access-hint-overlay');
  if (existing) {
    existing.remove();
    return;
  }
  const overlay = document.createElement('div');
  overlay.id = 'access-hint-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.45);z-index:9999;display:flex;align-items:center;justify-content:center;';
  const box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:16px;padding:32px 40px;max-width:400px;text-align:center;box-shadow:0 8px 30px rgba(0,0,0,0.2);';
  const title = document.createElement('h2');
  title.textContent = '乐鱼体育访问说明';
  title.style.cssText = 'margin:0 0 12px 0;font-size:22px;color:#222;';
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.textContent = '前往乐鱼体育官网';
  link.style.cssText = 'display:inline-block;margin:8px 0 12px 0;padding:10px 28px;background:#ff6b35;color:#fff;border-radius:30px;text-decoration:none;font-weight:bold;';
  const closeBtn = document.createElement('button');
  closeBtn.textContent = '关闭';
  closeBtn.style.cssText = 'display:block;margin:10px auto 0;padding:8px 24px;background:#ddd;border:none;border-radius:20px;cursor:pointer;font-size:14px;';
  closeBtn.addEventListener('click', () => overlay.remove());
  box.appendChild(title);
  box.appendChild(link);
  box.appendChild(closeBtn);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
}

function initSiteHelper() {
  const badge = createBadge(config.badgeText + ' ' + config.keyword);
  const card = createCard(config.cardTitle, config.cardDesc);
  const container = document.createElement('div');
  container.id = 'site-helper-container';
  container.style.cssText = 'padding:12px 24px;margin:20px auto;max-width:800px;';
  container.appendChild(badge);
  container.appendChild(card);
  const target = document.querySelector('main') || document.body;
  target.prepend(container);
}

document.addEventListener('DOMContentLoaded', initSiteHelper);