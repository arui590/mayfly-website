// 蜉蝣阁 - 阅读页面逻辑

async function loadChapter() {
  const params = new URLSearchParams(window.location.search);
  const novelId = params.get('novel');
  const chapterFile = params.get('file');
  const index = parseInt(params.get('index')) || 0;
  
  const contentContainer = document.getElementById('reading-content');
  const titleElement = document.getElementById('chapter-title');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const prevBtnBottom = document.getElementById('prev-btn-bottom');
  const nextBtnBottom = document.getElementById('next-btn-bottom');
  
  if (!novelId || !chapterFile) {
    contentContainer.innerHTML = '<div class="empty-state"><p>链接不完整</p></div>';
    return;
  }
  
  const novel = novelsData.novels.find(n => n.id === novelId);
  
  if (!novel) {
    contentContainer.innerHTML = '<div class="empty-state"><p>小说不存在</p></div>';
    return;
  }
  
  const chapter = novel.chapters[index];
  if (!chapter) {
    contentContainer.innerHTML = '<div class="empty-state"><p>章节不存在</p></div>';
    return;
  }
  
  // 更新标题
  titleElement.textContent = chapter.title;
  document.title = `${chapter.title} - ${novel.title} - 蜉蝣阁`;
  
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
    console.error('加载失败:', error);
    contentContainer.innerHTML = '<div class="empty-state"><p>加载失败，请稍后重试</p></div>';
  }
  
  // 上一章/下一章按钮
  if (index > 0 && novel.chapters[index - 1]) {
    const prevHref = `read.html?novel=${novelId}&file=${encodeURIComponent(novel.chapters[index - 1].file)}&index=${index - 1}`;
    prevBtn.href = prevHref;
    prevBtn.classList.remove('disabled');
    prevBtnBottom.href = prevHref;
    prevBtnBottom.classList.remove('disabled');
  }
  
  if (index < novel.chapters.length - 1 && novel.chapters[index + 1]) {
    const nextHref = `read.html?novel=${novelId}&file=${encodeURIComponent(novel.chapters[index + 1].file)}&index=${index + 1}`;
    nextBtn.href = nextHref;
    nextBtn.classList.remove('disabled');
    nextBtnBottom.href = nextHref;
    nextBtnBottom.classList.remove('disabled');
  }
}

// 初始化
document.addEventListener('DOMContentLoaded', loadChapter);
