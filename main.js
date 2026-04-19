// 蜉蝣阁 - 主逻辑

// 获取当前页面路径
function getPageParams() {
  const path = window.location.pathname;
  const params = new URLSearchParams(window.location.search);
  
  return {
    path,
    novelId: params.get('novel'),
    chapter: params.get('chapter'),
    chapterFile: params.get('file')
  };
}

// 渲染小说列表
function renderNovelList() {
  const container = document.getElementById('novel-list');
  if (!container) return;
  
  const novels = novelsData.novels;
  
  if (!novels || novels.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📖</div>
        <p>暂无小说</p>
        <p>去添加一本吧</p>
      </div>
    `;
    return;
  }
  
  let html = '<div class="novel-grid">';
  
  novels.forEach(novel => {
    const chapterCount = novel.chapters ? novel.chapters.length : 0;
    
    html += `
      <div class="novel-card" onclick="location.href='chapters.html?novel=${novel.id}'">
        <div class="novel-cover">${novel.cover}</div>
        <h3 class="novel-title">${novel.title}</h3>
        <p class="novel-author">${novel.author}</p>
        <p class="novel-desc">${novel.description}</p>
        <div class="novel-meta">
          <span>${chapterCount} 章</span>
          <span>点击阅读</span>
        </div>
      </div>
    `;
  });
  
  html += '</div>';
  container.innerHTML = html;
}

// 渲染章节列表
function renderChapterList() {
  const container = document.getElementById('chapter-list');
  if (!container) return;
  
  const { novelId } = getPageParams();
  const novel = novelsData.novels.find(n => n.id === novelId);
  
  if (!novel) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">❌</div>
        <p>小说不存在</p>
      </div>
    `;
    return;
  }
  
  // 更新页面标题
  document.title = `${novel.title} - 蜉蝣阁`;
  document.getElementById('novel-title').textContent = novel.title;
  
  if (!novel.chapters || novel.chapters.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📝</div>
        <p>暂无章节</p>
      </div>
    `;
    return;
  }
  
  let html = '<div class="chapter-list">';
  
  novel.chapters.forEach((chapter, index) => {
    html += `
      <div class="chapter-item">
        <a href="read.html?novel=${novelId}&file=${encodeURIComponent(chapter.file)}&index=${index}" class="chapter-link">
          <span>${chapter.title}</span>
          <span class="chapter-num">#${index + 1}</span>
        </a>
      </div>
    `;
  });
  
  html += '</div>';
  container.innerHTML = html;
}

// 渲染阅读页面
async function renderReadingPage() {
  const contentContainer = document.getElementById('reading-content');
  const titleElement = document.getElementById('chapter-title');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  
  if (!contentContainer) return;
  
  const { novelId, chapterFile, index } = getPageParams();
  const novel = novelsData.novels.find(n => n.id === novelId);
  
  if (!novel || !chapterFile) {
    contentContainer.innerHTML = '<div class="empty-state"><p>章节不存在</p></div>';
    return;
  }
  
  // 更新标题
  const chapterIndex = parseInt(index) || 0;
  const chapter = novel.chapters[chapterIndex];
  if (chapter) {
    titleElement.textContent = chapter.title;
    document.title = `${chapter.title} - ${novel.title} - 蜉蝣阁`;
  }
  
  // 加载章节内容
  try {
    const response = await fetch(chapterFile);
    let content = await response.text();
    
    // 移除 HTML 头部，只保留 body 内容
    const bodyMatch = content.match(/<body[^>]*>([\s\S]*)<\/body>/i);
    if (bodyMatch) {
      content = bodyMatch[1];
    }
    
    contentContainer.innerHTML = content;
  } catch (error) {
    contentContainer.innerHTML = '<div class="empty-state"><p>加载失败</p></div>';
  }
  
  // 上一章/下一章按钮
  if (chapterIndex > 0 && novel.chapters[chapterIndex - 1]) {
    prevBtn.href = `read.html?novel=${novelId}&file=${encodeURIComponent(novel.chapters[chapterIndex - 1].file)}&index=${chapterIndex - 1}`;
    prevBtn.classList.remove('disabled');
  }
  
  if (chapterIndex < novel.chapters.length - 1 && novel.chapters[chapterIndex + 1]) {
    nextBtn.href = `read.html?novel=${novelId}&file=${encodeURIComponent(novel.chapters[chapterIndex + 1].file)}&index=${chapterIndex + 1}`;
    nextBtn.classList.remove('disabled');
  }
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  const page = window.location.pathname;
  
  if (page.includes('chapters.html')) {
    renderChapterList();
  } else if (page.includes('read.html')) {
    renderReadingPage();
  } else {
    renderNovelList();
  }
});
