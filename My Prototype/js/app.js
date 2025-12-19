// App JS: routing by anchor, smooth transitions, mock API with localStorage, auth
document.addEventListener('DOMContentLoaded', function(){
  // Elements
  const themeToggle = document.getElementById('themeToggle');
  const darkToggle = document.getElementById('darkToggle');
  const body = document.body;
  const loginBtn = document.getElementById('loginBtn');
  const signupBtn = document.getElementById('signupBtn');
  const authModal = document.getElementById('authModal');
  const closeAuth = document.getElementById('closeAuth');
  const switchAuth = document.getElementById('switchAuth');
  const authForm = document.getElementById('authForm');
  const authTitle = document.getElementById('authTitle');
  const hamb = document.getElementById('hamb');
  const navlinks = document.querySelector('.navlinks');

  // theme
  const savedTheme = localStorage.getItem('theme') || 'light';
  if(savedTheme === 'dark') body.classList.add('dark');
  function toggleTheme(){
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }
  themeToggle.addEventListener('click', toggleTheme);
  darkToggle.addEventListener('click', toggleTheme);

  // hamburger for mobile
  hamb.addEventListener('click', ()=> navlinks.classList.toggle('open'));

  // Smooth anchor scroll with easing
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        window.scrollTo({top: target.offsetTop - 70, behavior: 'smooth'});
      }
    });
  });

  // Floating shapes subtle parallax
  const shapes = document.querySelectorAll('.shape');
  window.addEventListener('mousemove', (e)=>{
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    shapes.forEach((s,i)=>{
      s.style.transform = `translate(${(x-0.5)*20*(i+1)}px, ${(y-0.5)*12*(i+1)}px)`;
    });
  });

  // AUTH modal logic (mock auth with localStorage)
  function openAuth(mode='login'){
    authModal.classList.remove('hidden');
    authModal.setAttribute('aria-hidden','false');
    authTitle.textContent = mode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب';
    switchAuth.textContent = mode === 'login' ? 'إنشاء حساب جديد' : 'لديك حساب؟ دخول';
    authForm.dataset.mode = mode;
  }
  function closeAuthModal(){
    authModal.classList.add('hidden');
    authModal.setAttribute('aria-hidden','true');
  }
  loginBtn.addEventListener('click', ()=> openAuth('login'));
  signupBtn.addEventListener('click', ()=> openAuth('signup'));
  closeAuth.addEventListener('click', closeAuthModal);
  switchAuth.addEventListener('click', ()=>{
    const mode = authForm.dataset.mode === 'login' ? 'signup' : 'login';
    openAuth(mode);
  });

  authForm.addEventListener('submit', function(e){
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const mode = authForm.dataset.mode || 'login';
    if(mode === 'signup'){
      // save user in localStorage (mock)
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      if(users.find(u=>u.email===email)){ alert('المستخدم موجود بالفعل'); return; }
      users.push({email, password});
      localStorage.setItem('users', JSON.stringify(users));
      alert('تم إنشاء الحساب! يمكنك الآن تسجيل الدخول.');
      openAuth('login');
    } else {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find(u=>u.email===email && u.password===password);
      if(!user){ alert('بيانات غير صحيحة'); return; }
      localStorage.setItem('currentUser', email);
      alert('تم تسجيل الدخول بنجاح');
      closeAuthModal();
    }
  });

  // Mock API for journals using localStorage
  function apiSaveNote(note){
    // note: {id, title, body, created}
    const user = localStorage.getItem('currentUser') || 'guest';
    const key = 'notes_' + user;
    const notes = JSON.parse(localStorage.getItem(key) || '[]');
    notes.unshift(note);
    localStorage.setItem(key, JSON.stringify(notes));
  }
  function apiLoadNotes(){
    const user = localStorage.getItem('currentUser') || 'guest';
    const key = 'notes_' + user;
    return JSON.parse(localStorage.getItem(key) || '[]');
  }
  function apiClearNotes(){
    const user = localStorage.getItem('currentUser') || 'guest';
    const key = 'notes_' + user;
    localStorage.removeItem(key);
  }

  // Journal UI
  const noteTitle = document.getElementById('noteTitle');
  const noteBody = document.getElementById('noteBody');
  const saveNote = document.getElementById('saveNote');
  const notesList = document.getElementById('notesList');
  const clearNotes = document.getElementById('clearNotes');

  function renderNotes(){
    const notes = apiLoadNotes();
    notesList.innerHTML = '';
    if(notes.length===0){
      notesList.innerHTML = '<p class="muted">لا توجد ملاحظة حتى الآن.</p>';
      return;
    }
    notes.forEach(n=>{
      const el = document.createElement('div');
      el.className = 'note';
      el.innerHTML = `<div class="meta">${new Date(n.created).toLocaleString()}</div><h4>${n.title}</h4><p>${n.body}</p>`;
      notesList.appendChild(el);
    });
  }

  saveNote.addEventListener('click', ()=>{
    const title = noteTitle.value.trim() || 'ملاحظة بدون عنوان';
    const body = noteBody.value.trim() || '';
    const note = {id:Date.now(), title, body, created: Date.now()};
    apiSaveNote(note);
    noteTitle.value=''; noteBody.value='';
    renderNotes();
    alert('تم حفظ الملاحظة (محليًا في النسخة التجريبية).');
  });

  clearNotes.addEventListener('click', ()=>{
    if(confirm('هل متأكدة أنكِ عايزة تمسحي كل الملاحظات المحلية؟')) {
      apiClearNotes();
      renderNotes();
    }
  });

  // sample save button
  document.getElementById('saveSample').addEventListener('click', ()=>{
    const note = {id:Date.now(), title:'تحدي اليوم', body:'عملت تحدي اليوم وحسيت بتحسن صغير', created: Date.now()};
    apiSaveNote(note);
    renderNotes();
    alert('حُفظت كعينة!');
  });

  // initial render
  renderNotes();

  // CTA start scroll
  document.getElementById('ctaStart').addEventListener('click', ()=>{
    window.scrollTo({top: document.getElementById('journal').offsetTop - 70, behavior:'smooth'});
  });

});
