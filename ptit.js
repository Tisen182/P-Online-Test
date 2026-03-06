/* =====================================================================
   SVG ICONS
   ===================================================================== */
const I = {
  book:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  book16:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  clock:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  clock18:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  clock24:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  user:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  user16:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  user20:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  logout:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  search:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  filter:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`,
  send:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  check:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  check14:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  x:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  x14:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  eye:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeoff:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
  alert:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  warn:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  warn20:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  home:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  trophy:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 21 12 21 16 21"/><line x1="12" y1="17" x2="12" y2="21"/><path d="M7 4H2v3c0 3.31 2.69 6 6 6"/><path d="M17 4h5v3c0 3.31-2.69 6-6 6"/><path d="M7 4h10v8a5 5 0 0 1-10 0V4z"/></svg>`,
  trophy16:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 21 12 21 16 21"/><line x1="12" y1="17" x2="12" y2="21"/><path d="M7 4H2v3c0 3.31 2.69 6 6 6"/><path d="M7 4h10v8a5 5 0 0 1-10 0V4z"/><path d="M17 4h5v3c0 3.31-2.69 6-6 6"/></svg>`,
  trophy20:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 21 12 21 16 21"/><line x1="12" y1="17" x2="12" y2="21"/><path d="M7 4H2v3c0 3.31 2.69 6 6 6"/><path d="M7 4h10v8a5 5 0 0 1-10 0V4z"/><path d="M17 4h5v3c0 3.31-2.69 6-6 6"/></svg>`,
  trophy24:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 21 12 21 16 21"/><line x1="12" y1="17" x2="12" y2="21"/><path d="M7 4H2v3c0 3.31 2.69 6 6 6"/><path d="M7 4h10v8a5 5 0 0 1-10 0V4z"/><path d="M17 4h5v3c0 3.31-2.69 6-6 6"/></svg>`,
  checkcircle:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  checkcircle20:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  checkcircle24:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  xcircle:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
  xcircle20:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
  barchart:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  barchart2:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="12" width="5" height="8"/><rect x="10" y="8" width="5" height="12"/><rect x="17" y="4" width="5" height="16"/></svg>`,
  barchart3:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  users:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  users20:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  dashboard:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  grad:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  plus:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  pluscircle:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
  edit:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  trash:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
  trash16:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
  arrow:`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  arrowleft:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  chevdown:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
  chevup:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`,
  chevdown12:`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
  chevup12:`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`,
  lock:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  unlock:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>`,
  calendar:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  trending:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
  download:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  shield:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
  menu:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  save:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>`,
  upload:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>`,
};

// helper used by render functions – pulls a template from HTML and performs simple {{key}} replacements
function renderTemplate(id, data = {}) {
  let tpl = document.getElementById(id)?.innerHTML || '';
  return tpl.replace(/\{\{(.+?)\}\}/g, (m, key) => {
    const k = key.trim();
    return data[k] !== undefined ? data[k] : '';
  });
}

/* =====================================================================
   MOCK DATA
   ===================================================================== */
const MOCK_EXAMS = [
  {id:'exam1',title:'Introduction to Programming',description:'Basic Python programming concepts including variables, data types, loops, and functions.',subject:'CSE101',category:'Practice',status:'free',duration:30,totalParticipants:145,completionRate:92,averageScore:7.4,createdAt:'2024-09-01',questions:[
    {id:'q1_1',text:'What is the output of `print(type(3.14))`?',options:["<class 'int'>","<class 'float'>","<class 'double'>","<class 'number'>"],correctAnswer:1,explanation:"3.14 is a floating-point number, so its type is 'float'."},
    {id:'q1_2',text:'Which keyword is used to define a function in Python?',options:['function','def','func','define'],correctAnswer:1,explanation:"In Python, the 'def' keyword is used to define a function."},
    {id:'q1_3',text:'What does the `len()` function return for the string "Hello"?',options:['4','5','6','Error'],correctAnswer:1,explanation:'"Hello" has 5 characters: H, e, l, l, o.'},
    {id:'q1_4',text:'What is the output of `print(10 // 3)`?',options:['3','3.33','4','1'],correctAnswer:0,explanation:"'//' is integer (floor) division. 10 // 3 = 3 with remainder 1."},
    {id:'q1_5',text:'Which of the following creates an empty list in Python?',options:['list = {}','list = []','list = ()','list = new List()'],correctAnswer:1,explanation:'Square brackets [] create an empty list. {} creates a dict, () creates a tuple.'},
    {id:'q1_6',text:'What is the output of `print(2 ** 8)`?',options:['16','64','256','128'],correctAnswer:2,explanation:'** is the exponentiation operator. 2^8 = 256.'},
    {id:'q1_7',text:'How do you add an element to the end of a list in Python?',options:['list.add(x)','list.push(x)','list.append(x)','list.insert(x)'],correctAnswer:2,explanation:'The append() method adds an element to the end of a list.'},
    {id:'q1_8',text:'Which statement is used for exception handling in Python?',options:['try/catch','try/except','catch/throw','handle/except'],correctAnswer:1,explanation:'Python uses try/except blocks for exception handling.'},
    {id:'q1_9',text:'What is a tuple in Python?',options:['A mutable ordered collection','An immutable ordered collection','A key-value pair collection','An unordered collection'],correctAnswer:1,explanation:'Tuples are immutable (cannot be changed after creation) ordered sequences.'},
    {id:'q1_10',text:'Which function converts a string to an integer in Python?',options:['str()','float()','int()','convert()'],correctAnswer:2,explanation:'int() converts a string or float to an integer.'},
  ]},
  {id:'exam2',title:'Data Structures & Algorithms - Midterm',description:'Covers arrays, linked lists, trees, graphs, and algorithm complexity analysis.',subject:'CSE201',category:'Midterm',status:'scheduled',scheduledTime:'2025-03-15T08:00:00',endTime:'2025-03-15T10:00:00',duration:60,totalParticipants:118,completionRate:88,averageScore:6.8,createdAt:'2024-09-01',questions:[
    {id:'q2_1',text:'What is the time complexity of binary search?',options:['O(n)','O(log n)','O(n²)','O(1)'],correctAnswer:1,explanation:'Binary search halves the search space each iteration, giving O(log n) complexity.'},
    {id:'q2_2',text:'Which data structure uses the LIFO (Last In, First Out) principle?',options:['Queue','Stack','Deque','Priority Queue'],correctAnswer:1,explanation:'A Stack follows LIFO: the last element pushed is the first to be popped.'},
    {id:'q2_3',text:'What is the worst-case time complexity of QuickSort?',options:['O(n log n)','O(n²)','O(n)','O(log n)'],correctAnswer:1,explanation:'QuickSort worst case is O(n²) when the pivot is consistently the smallest or largest element.'},
    {id:'q2_4',text:'Which tree traversal visits nodes in Left-Root-Right order?',options:['Pre-order','In-order','Post-order','Level-order'],correctAnswer:1,explanation:'In-order traversal (Left, Root, Right) on a BST produces sorted output.'},
    {id:'q2_5',text:'What is the time complexity of inserting at the head of a singly linked list?',options:['O(n)','O(log n)','O(1)','O(n log n)'],correctAnswer:2,explanation:'Inserting at the head only requires updating the head pointer — O(1).'},
    {id:'q2_6',text:'In a max-heap, what is the property of the root element?',options:['It is the smallest element','It is the largest element','It is a random element','It is the median element'],correctAnswer:1,explanation:'In a max-heap, the root is always the maximum element.'},
    {id:'q2_7',text:'What is the main advantage of a hash table over other data structures?',options:['O(1) average time for lookup, insert, delete','Always sorted data','Uses less memory','Sequential access pattern'],correctAnswer:0,explanation:'Hash tables provide O(1) average time complexity for common operations.'},
    {id:'q2_8',text:'What is the height of a balanced binary tree with n nodes?',options:['O(n)','O(log n)','O(√n)','O(n²)'],correctAnswer:1,explanation:'A balanced binary tree has height O(log n).'},
    {id:'q2_9',text:'Which data structure is best suited for implementing BFS (Breadth-First Search)?',options:['Stack','Queue','Priority Queue','Array'],correctAnswer:1,explanation:'BFS uses a Queue to process nodes level by level.'},
    {id:'q2_10',text:'A graph with V vertices stored as an adjacency matrix requires how much space?',options:['O(V + E)','O(V²)','O(E)','O(V log V)'],correctAnswer:1,explanation:'An adjacency matrix is a V×V 2D array, requiring O(V²) space.'},
  ]},
  {id:'exam3',title:'Computer Networks - Final Exam',description:'Comprehensive exam covering OSI model, TCP/IP, routing protocols, and network security.',subject:'NET301',category:'Final',status:'scheduled',scheduledTime:'2025-05-20T13:00:00',endTime:'2025-05-20T14:30:00',duration:90,totalParticipants:102,completionRate:85,averageScore:6.5,createdAt:'2024-09-01',questions:[
    {id:'q3_1',text:'What does HTTP stand for?',options:['HyperText Transfer Protocol','HyperText Transmission Protocol','High Transfer Text Protocol','Hyperlink Text Transfer Protocol'],correctAnswer:0,explanation:'HTTP stands for HyperText Transfer Protocol.'},
    {id:'q3_2',text:'Which OSI layer is responsible for routing packets between networks?',options:['Data Link Layer (Layer 2)','Network Layer (Layer 3)','Transport Layer (Layer 4)','Session Layer (Layer 5)'],correctAnswer:1,explanation:'The Network Layer (Layer 3) handles logical addressing and routing.'},
    {id:'q3_3',text:'How many bits are in an IPv4 address?',options:['16 bits','32 bits','64 bits','128 bits'],correctAnswer:1,explanation:'IPv4 addresses are 32 bits long, written as 4 octets (e.g., 192.168.1.1).'},
    {id:'q3_4',text:'Which port does HTTPS use by default?',options:['80','8080','443','8443'],correctAnswer:2,explanation:'HTTPS uses port 443 by default (HTTP uses port 80).'},
    {id:'q3_5',text:'What is the primary function of DNS?',options:['Assign IP addresses automatically','Translate domain names to IP addresses','Encrypt network traffic','Route packets between networks'],correctAnswer:1,explanation:'DNS (Domain Name System) translates human-readable domain names to IP addresses.'},
    {id:'q3_6',text:'Which protocol provides reliable, ordered data transmission?',options:['UDP','IP','TCP','ICMP'],correctAnswer:2,explanation:'TCP (Transmission Control Protocol) guarantees reliable, ordered delivery.'},
    {id:'q3_7',text:'What does ARP resolve?',options:['Domain names to IP addresses','IP addresses to MAC addresses','Port numbers to services','URLs to web pages'],correctAnswer:1,explanation:'ARP (Address Resolution Protocol) maps IP addresses to MAC addresses on a local network.'},
    {id:'q3_8',text:'Which network topology connects all devices to a central hub or switch?',options:['Ring','Mesh','Bus','Star'],correctAnswer:3,explanation:'In a Star topology, all devices connect to a central hub or switch.'},
    {id:'q3_9',text:'What is the purpose of a subnet mask?',options:['Encrypting network traffic','Identifying the network and host portions of an IP address','Routing packets between subnets','Assigning dynamic IP addresses'],correctAnswer:1,explanation:'A subnet mask separates the network address from the host address.'},
    {id:'q3_10',text:'What is the purpose of the TCP three-way handshake?',options:['Data encryption','Establishing a reliable connection','Error correction in transit','Flow control'],correctAnswer:1,explanation:'The SYN, SYN-ACK, ACK three-way handshake establishes a TCP connection.'},
  ]},
  {id:'exam4',title:'Database Systems - Quick Quiz',description:'Quiz covering SQL basics, normalization, transactions, and relational database concepts.',subject:'DB201',category:'Quiz',status:'free',duration:20,totalParticipants:178,completionRate:95,averageScore:7.9,createdAt:'2024-09-15',questions:[
    {id:'q4_1',text:'What does SQL stand for?',options:['Structured Query Language','Simple Query Language','Standard Query Language','Sequential Query Language'],correctAnswer:0,explanation:'SQL stands for Structured Query Language.'},
    {id:'q4_2',text:'Which SQL command retrieves data from a table?',options:['GET','FETCH','SELECT','RETRIEVE'],correctAnswer:2,explanation:'SELECT is the SQL command used to query and retrieve data.'},
    {id:'q4_3',text:'What is a primary key in a relational database?',options:['A key used for data encryption','A unique identifier for each record in a table','A foreign key reference to another table','An index for faster searching'],correctAnswer:1,explanation:'A primary key uniquely identifies each row in a database table.'},
    {id:'q4_4',text:'What does the JOIN operation accomplish in SQL?',options:['Creates a new database table','Combines rows from two or more tables based on a related column','Deletes duplicate records','Sorts the query result set'],correctAnswer:1,explanation:'JOIN combines rows from multiple tables based on a related column condition.'},
    {id:'q4_5',text:'What is database normalization?',options:['Converting data to normal text format','Organizing data to reduce redundancy and improve integrity','Encrypting the database for security','Creating database backups'],correctAnswer:1,explanation:'Normalization organizes tables to reduce data redundancy and dependency.'},
    {id:'q4_6',text:'Which SQL clause filters grouped results?',options:['WHERE','FILTER','HAVING','GROUP BY'],correctAnswer:2,explanation:'HAVING filters grouped data, while WHERE filters individual rows.'},
    {id:'q4_7',text:'What is a foreign key?',options:['A key used from another database system','A column that references the primary key in another table','A composite key made of multiple columns','A unique identifier that cannot be null'],correctAnswer:1,explanation:'A foreign key creates a link between two tables by referencing the primary key of another table.'},
    {id:'q4_8',text:'Which JOIN type returns all records from both tables?',options:['INNER JOIN','LEFT JOIN','RIGHT JOIN','FULL OUTER JOIN'],correctAnswer:3,explanation:'FULL OUTER JOIN returns all records from both tables, with NULLs where no match exists.'},
    {id:'q4_9',text:'In database terminology, what is a transaction?',options:['A financial payment operation','A sequence of operations that must all succeed or all fail together','A type of complex database query','A scheduled database backup'],correctAnswer:1,explanation:'A transaction is an atomic unit of work — either all operations succeed or all are rolled back.'},
    {id:'q4_10',text:'Which ACID property ensures data remains consistent before and after a transaction?',options:['Atomicity','Consistency','Isolation','Durability'],correctAnswer:1,explanation:'Consistency ensures a transaction brings the database from one valid state to another.'},
  ]},
  {id:'exam5',title:'Operating Systems - Practice Test',description:'Practice test on processes, scheduling, memory management, deadlocks, and file systems.',subject:'OS301',category:'Practice',status:'free',duration:45,totalParticipants:134,completionRate:91,averageScore:7.1,createdAt:'2024-10-01',questions:[
    {id:'q5_1',text:'What is a process in an operating system?',options:['A stored program on disk','A program in execution','A file in the filesystem','A hardware component'],correctAnswer:1,explanation:'A process is a program that is being executed, with its own memory space and resources.'},
    {id:'q5_2',text:'What does the CPU scheduler decide?',options:['How to allocate memory to processes','Which process runs on the CPU next','How to handle file read/write operations','How to manage network connections'],correctAnswer:1,explanation:'The CPU scheduler determines which ready process gets to run on the CPU.'},
    {id:'q5_3',text:'What is a deadlock?',options:['A program crash due to a memory error','A situation where processes wait indefinitely for resources held by each other','A memory overflow condition','A corrupted file system error'],correctAnswer:1,explanation:'A deadlock occurs when processes are in a circular wait, each holding a resource the next needs.'},
    {id:'q5_4',text:'What is virtual memory?',options:['Memory that is simulated and does not physically exist','A technique that uses disk space to extend available RAM','RAM used by virtual machines','CPU cache memory'],correctAnswer:1,explanation:"Virtual memory uses disk (swap space) to extend the system's apparent RAM capacity."},
    {id:'q5_5',text:'Which scheduling algorithm selects the job with the shortest remaining time?',options:['First Come First Served (FCFS)','Round Robin','Shortest Job First (SJF)','Priority Scheduling'],correctAnswer:2,explanation:'SJF minimizes average waiting time by prioritizing the shortest next CPU burst.'},
    {id:'q5_6',text:'What is a semaphore used for?',options:['A type of network signaling protocol','A synchronization primitive for controlling access to shared resources','A memory management data structure','A file system journaling mechanism'],correctAnswer:1,explanation:'Semaphores are integer variables used to synchronize concurrent processes.'},
    {id:'q5_7',text:'What is the key difference between a process and a thread?',options:['They are identical in all aspects','Threads share the same memory space within a process','Processes always run faster than threads','Threads cannot communicate with each other'],correctAnswer:1,explanation:'Threads within the same process share memory and resources, making communication easier.'},
    {id:'q5_8',text:'What does paging in memory management involve?',options:['Sending pages to a network printer','Dividing physical memory into fixed-size frames and logical memory into pages','Organizing files in paginated documents','Caching frequently used data in registers'],correctAnswer:1,explanation:'Paging divides memory into fixed-size units to eliminate external fragmentation.'},
    {id:'q5_9',text:"Which algorithm prevents deadlocks by simulating resource allocation to check system safety?",options:["Banker's Algorithm",'Round Robin Scheduling','LRU Page Replacement','Clock Algorithm'],correctAnswer:0,explanation:"The Banker's Algorithm avoids deadlocks by only granting requests that keep the system in a safe state."},
    {id:'q5_10',text:'What is the purpose of an interrupt in an operating system?',options:['To forcibly stop the computer','To signal the CPU that an event requires immediate attention','To allocate memory to a process','To schedule the next process'],correctAnswer:1,explanation:'Interrupts allow hardware or software to signal the CPU to handle an event asynchronously.'},
  ]},
  {id:'exam6',title:'Web Development - Final Exam',description:'Final exam covering HTML, CSS, JavaScript, React, REST APIs, and web security fundamentals.',subject:'WEB401',category:'Final',status:'scheduled',scheduledTime:'2025-05-25T08:00:00',endTime:'2025-05-25T10:00:00',duration:60,totalParticipants:89,completionRate:87,averageScore:7.2,createdAt:'2024-10-15',questions:[
    {id:'q6_1',text:'What does HTML stand for?',options:['HyperText Markup Language','High Technology Markup Language','HyperText Module Language','Hyperlink Text Markup Language'],correctAnswer:0,explanation:'HTML stands for HyperText Markup Language.'},
    {id:'q6_2',text:'Which CSS property changes the text color of an element?',options:['font-color','text-color','color','text-style'],correctAnswer:2,explanation:"The 'color' property sets the text color in CSS."},
    {id:'q6_3',text:'What does the `async` attribute do when added to a &lt;script&gt; tag?',options:['Makes the script run synchronously before page load','Downloads and executes the script asynchronously without blocking HTML parsing','Defers script execution until after DOM is ready','Runs the script in a separate Web Worker'],correctAnswer:1,explanation:'async downloads the script in parallel and executes it as soon as it is downloaded.'},
    {id:'q6_4',text:'Which HTTP method is typically used to send data to create a new resource?',options:['GET','DELETE','POST','HEAD'],correctAnswer:2,explanation:'POST is used to submit data and create new resources on the server.'},
    {id:'q6_5',text:'What is CSS Flexbox primarily used for?',options:['Adding 3D transformation effects','Creating one-dimensional (row or column) layouts','Animating CSS properties','Managing asynchronous server requests'],correctAnswer:1,explanation:'Flexbox is a one-dimensional layout model for distributing space along a row or column.'},
    {id:'q6_6',text:'Which React hook is used to perform side effects (e.g., data fetching, subscriptions)?',options:['useState','useEffect','useContext','useReducer'],correctAnswer:1,explanation:'useEffect runs after render and handles side effects like data fetching or DOM manipulation.'},
    {id:'q6_7',text:'What is the Virtual DOM in React?',options:['A virtual reality browser interface','A lightweight in-memory representation of the actual DOM','A server-side backup of the DOM','A server-side rendering technique'],correctAnswer:1,explanation:'React maintains a Virtual DOM to efficiently compute and apply minimal real DOM updates.'},
    {id:'q6_8',text:'What does REST stand for in web development?',options:['Remote Execution of State Transfer','Representational State Transfer','Remote Service Technology','Real-time Service Technology'],correctAnswer:1,explanation:'REST (Representational State Transfer) is an architectural style for designing web APIs.'},
    {id:'q6_9',text:'Which JavaScript method converts a JavaScript object to a JSON string?',options:['JSON.parse()','JSON.stringify()','JSON.encode()','JSON.serialize()'],correctAnswer:1,explanation:'JSON.stringify() serializes a JavaScript value to a JSON string.'},
    {id:'q6_10',text:'What is CORS (Cross-Origin Resource Sharing)?',options:['A JavaScript programming framework','A browser security mechanism controlling cross-origin HTTP requests','A CSS layout technique','A type of database query language'],correctAnswer:1,explanation:'CORS is a browser security feature that restricts web pages from making requests to a different origin.'},
  ]},
];

const MOCK_USERS = [
  {id:'u1',username:'student1',email:'student1@ptit.edu.vn',password:'password123',role:'student',fullName:'Nguyễn Văn An',studentId:'B21DCCN001',createdAt:'2024-09-01'},
  {id:'u2',username:'student2',email:'student2@ptit.edu.vn',password:'password123',role:'student',fullName:'Trần Thị Bình',studentId:'B21DCCN002',createdAt:'2024-09-01'},
  {id:'u3',username:'student3',email:'student3@ptit.edu.vn',password:'password123',role:'student',fullName:'Lê Quang Cường',studentId:'B21DCCN003',createdAt:'2024-09-02'},
  {id:'u4',username:'student4',email:'student4@ptit.edu.vn',password:'password123',role:'student',fullName:'Phạm Thị Dung',studentId:'B21DCCN004',createdAt:'2024-09-02'},
  {id:'u5',username:'student5',email:'student5@ptit.edu.vn',password:'password123',role:'student',fullName:'Hoàng Văn Em',studentId:'B21DCCN005',createdAt:'2024-09-03'},
  {id:'u6',username:'student6',email:'student6@ptit.edu.vn',password:'password123',role:'student',fullName:'Vũ Thị Phương',studentId:'B21DCCN006',createdAt:'2024-09-03'},
  {id:'u7',username:'student7',email:'student7@ptit.edu.vn',password:'password123',role:'student',fullName:'Đỗ Minh Quân',studentId:'B21DCCN007',createdAt:'2024-09-04'},
  {id:'admin1',username:'admin',email:'admin@ptit.edu.vn',password:'admin123',role:'admin',fullName:'Quản Trị Viên',createdAt:'2024-01-01'},
];

const MOCK_RESULTS = [
  {id:'r1',examId:'exam1',userId:'u1',answers:[1,1,1,0,1,2,2,1,1,2],score:9.0,totalQuestions:10,correctAnswers:9,completedAt:'2024-11-10T09:30:00',timeSpent:1245,status:'completed'},
  {id:'r2',examId:'exam4',userId:'u1',answers:[0,2,1,1,1,2,1,3,1,1],score:10.0,totalQuestions:10,correctAnswers:10,completedAt:'2024-11-15T14:20:00',timeSpent:876,status:'completed'},
  {id:'r3',examId:'exam5',userId:'u2',answers:[1,1,1,1,2,1,1,1,0,1],score:10.0,totalQuestions:10,correctAnswers:10,completedAt:'2024-11-20T10:00:00',timeSpent:1800,status:'completed'},
];

const MONTHLY_STATS = [
  {month:'Sep',participants:45,completionRate:85},{month:'Oct',participants:72,completionRate:88},
  {month:'Nov',participants:98,completionRate:91},{month:'Dec',participants:67,completionRate:87},
  {month:'Jan',participants:110,completionRate:93},{month:'Feb',participants:130,completionRate:90},
];
const SCORE_DISTRIBUTION = [
  {range:'0-2',count:8},{range:'2-4',count:15},{range:'4-5',count:22},
  {range:'5-6',count:34},{range:'6-7',count:52},{range:'7-8',count:48},
  {range:'8-10',count:41},
];

/* =====================================================================
   STORAGE
   ===================================================================== */
const KEYS = {USER:'ptit_current_user',USERS:'ptit_users',EXAMS:'ptit_exams',RESULTS:'ptit_results',INIT:'ptit_initialized'};

function initStorage() {
  if (!localStorage.getItem(KEYS.INIT)) {
    localStorage.setItem(KEYS.USERS, JSON.stringify(MOCK_USERS));
    localStorage.setItem(KEYS.EXAMS, JSON.stringify(MOCK_EXAMS));
    localStorage.setItem(KEYS.RESULTS, JSON.stringify(MOCK_RESULTS));
    localStorage.setItem(KEYS.INIT, 'true');
  }
}
const getUser = () => { try { return JSON.parse(localStorage.getItem(KEYS.USER) || 'null'); } catch { return null; } };
const getUsers = () => { try { return JSON.parse(localStorage.getItem(KEYS.USERS) || '[]'); } catch { return []; } };
const getExams = () => { try { return JSON.parse(localStorage.getItem(KEYS.EXAMS) || '[]'); } catch { return []; } };
const getResults = () => { try { return JSON.parse(localStorage.getItem(KEYS.RESULTS) || '[]'); } catch { return []; } };
const saveUser = u => localStorage.setItem(KEYS.USER, JSON.stringify(u));
const saveUsers = us => localStorage.setItem(KEYS.USERS, JSON.stringify(us));
const saveExams = ex => localStorage.setItem(KEYS.EXAMS, JSON.stringify(ex));
const saveResults = rs => localStorage.setItem(KEYS.RESULTS, JSON.stringify(rs));
const getExamById = id => getExams().find(e => e.id === id) || null;
const getResultForExam = (examId, userId) => getResults().find(r => r.examId === examId && r.userId === userId) || null;

/* =====================================================================
   AUTH
   ===================================================================== */
function doLogin(username, password) {
  const users = getUsers();
  const found = users.find(u => u.username === username && u.password === password);
  if (found) { saveUser(found); return { success: true, user: found }; }
  return { success: false, message: 'Invalid username or password.' };
}
function doRegister(username, email, password, fullName) {
  const users = getUsers();
  if (users.find(u => u.username === username)) return { success: false, message: 'Username already exists.' };
  if (users.find(u => u.email === email)) return { success: false, message: 'Email already registered.' };
  const newUser = {
    id: `u${Date.now()}`, username, email, password, role: 'student', fullName,
    studentId: `B24DCCN${String(users.filter(u => u.role === 'student').length).padStart(3, '0')}`,
    createdAt: new Date().toISOString().split('T')[0]
  };
  saveUsers([...users, newUser]);
  saveUser(newUser);
  return { success: true, user: newUser };
}
function doLogout() { localStorage.removeItem(KEYS.USER); }

/* =====================================================================
   EXAM STATE
   ===================================================================== */
let ES = { started: false, submitted: false, answers: [], timeLeft: 0, interval: null, examId: null };
function cleanupTimer() { if (ES.interval) { clearInterval(ES.interval); ES.interval = null; } }

/* =====================================================================
   ROUTER
   ===================================================================== */
function navigate(path) { location.hash = path; }
function getRoute() { return location.hash.replace('#', '') || '/login'; }

/* =====================================================================
   HELPERS
   ===================================================================== */
function esc(s) { return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function fmtTime(s) { const m = Math.floor(s / 60), sc = s % 60; return `${String(m).padStart(2,'0')}:${String(sc).padStart(2,'0')}`; }
function fmtDt(iso) { if (!iso) return '—'; const d = new Date(iso); return d.toLocaleString('en-GB', {day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}); }
function fmtDate(iso) { if (!iso) return '—'; return new Date(iso).toLocaleDateString('en-GB'); }

function gradeInfo(score) {
  if (score >= 9) return { label: 'Outstanding', color: '#7c3aed', bg: '#f3e8ff', ring: '#c4b5fd' };
  if (score >= 8) return { label: 'Excellent', color: '#16a34a', bg: '#f0fdf4', ring: '#86efac' };
  if (score >= 7) return { label: 'Good', color: '#1d4ed8', bg: '#eff6ff', ring: '#93c5fd' };
  if (score >= 5) return { label: 'Average', color: '#d97706', bg: '#fffbeb', ring: '#fde68a' };
  return { label: 'Needs Improvement', color: '#dc2626', bg: '#fef2f2', ring: '#fca5a5' };
}
function scoreBarClass(s) {
  if (s >= 8) return 'score-high';
  if (s >= 6) return 'score-mid';
  if (s >= 4) return 'score-low-mid';
  return 'score-low';
}

/* =====================================================================
   NAVBAR
   ===================================================================== */
function renderNavbar() {
  const user = getUser();
  return `<nav class="navbar">
  <div class="navbar-inner">
    <div class="navbar-logo" onclick="navigate('/dashboard')" style="cursor:pointer">
      <div class="navbar-logo-icon">${I.book16}</div>
      <div>
        <div class="navbar-brand">PTIT</div>
        <span class="navbar-sub">Online Test System</span>
      </div>
    </div>
    <div class="flex items-center gap-6">
      ${user ? `
      <div class="flex items-center gap-3">
        <div class="navbar-user-chip">
          <div class="navbar-user-avatar">${I.user}</div>
          <div>
            <div style="font-size:.875rem;color:#fff;font-weight:600">${esc(user.fullName)}</div>
            ${user.studentId ? `<div style="font-size:.75rem;color:#fecdd3">(${user.studentId})</div>` : ''}
          </div>
        </div>
        <button class="navbar-logout-btn" onclick="onLogout()">${I.logout} Logout</button>
      </div>` : ''}
    </div>
  </div>
</nav>`;
}

/* =====================================================================
   PAGE: LOGIN
   ===================================================================== */
function renderLogin() {
  document.getElementById('app').innerHTML = renderTemplate('tmpl-login', {
    book: I.book,
    eye: I.eye
  });
}

function fillLogin(u, p) {
  document.getElementById('l-user').value = u;
  document.getElementById('l-pass').value = p;
}

function onLoginSubmit(e) {
  e.preventDefault();
  const u = document.getElementById('l-user').value.trim();
  const p = document.getElementById('l-pass').value;
  let ok = true;
  if (!u) { setErr('l-user-err', 'Username is required.'); ok = false; } else clrErr('l-user-err');
  if (!p) { setErr('l-pass-err', 'Password is required.'); ok = false; }
  else if (p.length < 6) { setErr('l-pass-err', 'Password must be at least 6 characters.'); ok = false; }
  else clrErr('l-pass-err');
  if (!ok) return;
  const btn = document.getElementById('login-btn');
  btn.disabled = true; btn.textContent = 'Signing in…';
  setTimeout(() => {
    const res = doLogin(u, p);
    btn.disabled = false; btn.textContent = 'Sign In';
    if (res.success) { navigate(res.user.role === 'admin' ? '/admin/dashboard' : '/dashboard'); }
    else { document.getElementById('login-alert').innerHTML = `<div class="alert-box alert-error">${I.alert} ${esc(res.message)}</div>`; }
  }, 600);
}

/* =====================================================================
   PAGE: REGISTER
   ===================================================================== */
function renderRegister() {
  const featuresArr = ['Access all practice exams for free','Track your progress and scores','Review detailed answer explanations','Participate in scheduled exams'];
  const featuresHTML = featuresArr.map(t => `<li><span style="color:#FFB81C">${I.check14}</span> ${t}</li>`).join('');
  document.getElementById('app').innerHTML = renderTemplate('tmpl-register', {
    book: I.book,
    eye: I.eye,
    checkcircle24: I.checkcircle24,
    features: featuresHTML
  });
}

function onRegisterSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('r-name').value.trim();
  const user = document.getElementById('r-user').value.trim();
  const email = document.getElementById('r-email').value.trim();
  const pass = document.getElementById('r-pass').value;
  const conf = document.getElementById('r-confirm').value;
  let ok = true;
  if (!name) { setErr('r-name-err', 'Full name is required.'); ok = false; } else clrErr('r-name-err');
  if (!user) { setErr('r-user-err', 'Username is required.'); ok = false; }
  else if (user.length < 3) { setErr('r-user-err', 'Username must be at least 3 characters.'); ok = false; }
  else if (!/^[a-zA-Z0-9_]+$/.test(user)) { setErr('r-user-err', 'Username can only contain letters, numbers, underscores.'); ok = false; }
  else clrErr('r-user-err');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr('r-email-err', 'Please enter a valid email address.'); ok = false; } else clrErr('r-email-err');
  if (!pass || pass.length < 6) { setErr('r-pass-err', 'Password must be at least 6 characters.'); ok = false; } else clrErr('r-pass-err');
  if (!conf) { setErr('r-confirm-err', 'Please confirm your password.'); ok = false; }
  else if (pass !== conf) { setErr('r-confirm-err', 'Passwords do not match.'); ok = false; }
  else clrErr('r-confirm-err');
  if (!ok) return;
  const btn = document.getElementById('reg-btn');
  btn.disabled = true; btn.textContent = 'Creating Account…';
  setTimeout(() => {
    const res = doRegister(user, email, pass, name);
    btn.disabled = false; btn.textContent = 'Create Account';
    if (res.success) {
      document.getElementById('reg-form-wrap').style.display = 'none';
      document.getElementById('reg-success').style.display = 'block';
      setTimeout(() => navigate('/dashboard'), 1500);
    } else {
      document.getElementById('reg-alert').innerHTML = `<div class="alert-box alert-error">${I.alert} ${esc(res.message)}</div>`;
    }
  }, 600);
}

/* =====================================================================
   PAGE: DASHBOARD
   ===================================================================== */
let _dashSearch = '', _dashCat = 'All', _dashStatus = 'All';

function renderDashboard() {
  const user = getUser();
  const allExams = getExams();
  const filtered = allExams.filter(e => {
    const ms = !_dashSearch || e.title.toLowerCase().includes(_dashSearch.toLowerCase()) || e.subject.toLowerCase().includes(_dashSearch.toLowerCase());
    const mc = _dashCat === 'All' || e.category === _dashCat;
    const mst = _dashStatus === 'All' || e.status === _dashStatus;
    return ms && mc && mst;
  });
  const freeExams = filtered.filter(e => e.status === 'free');
  const schedExams = filtered.filter(e => e.status === 'scheduled');

  // build filter options html
  const catOptions = ['All','Practice','Quiz','Midterm','Final'].map(c => `<select class="filter-select" onchange="onDashCat(this.value)"><option value="${c}" ${_dashCat===c?'selected':''}>${c}</option></select>`).join('');
  const statusOptions = `<select class="filter-select" onchange="onDashStatus(this.value)">
          <option value="All" ${_dashStatus==='All'?'selected':''}>All Status</option>
          <option value="free" ${_dashStatus==='free'?'selected':''}>Free Access</option>
          <option value="scheduled" ${_dashStatus==='scheduled'?'selected':''}>Scheduled</option>
        </select>`;

  let examSections = '';
  if (filtered.length === 0) {
    examSections = `
    <div style="text-align:center;padding:64px 24px;color:var(--gray-400)">
      <div style="opacity:.3;margin-bottom:12px">${I.book}</div>
      <p>No exams found matching your search.</p>
    </div>`;
  } else {
    if (freeExams.length) {
      examSections += `
    <div class="sec-head">
      <div class="sec-bar sec-bar-red"></div>
      <div class="sec-title">Free Access Exams</div>
      <span class="sec-count">${freeExams.length}</span>
    </div>
    <div class="exams-grid">${freeExams.map(e => examCard(e, user)).join('')}</div>`;
    }
    if (schedExams.length) {
      examSections += `
    <div class="sec-head">
      <div class="sec-bar sec-bar-dark"></div>
      <div class="sec-title">Scheduled Exams</div>
      <span class="sec-count">${schedExams.length}</span>
    </div>
    <div class="exams-grid">${schedExams.map(e => examCard(e, user)).join('')}</div>`;
    }
  }

  document.getElementById('app').innerHTML = renderTemplate('tmpl-dashboard', {
    navbar: renderNavbar(),
    firstName: esc(user.fullName.split(' ')[0]),
    studentIdInfo: user.studentId ? `Student ID: <strong>${user.studentId}</strong> &nbsp;·&nbsp; ` : '',
    search: I.search,
    searchValue: esc(_dashSearch),
    filterIcon: I.filter,
    filterCatOptions: catOptions,
    filterStatusOptions: statusOptions,
    examSections
  });
}

function examCard(exam, user) {
  const result = getResultForExam(exam.id, user.id);
  const done = !!result;
  const scoreBarW = done ? result.score * 10 : 0;
  const sb = done ? scoreBarClass(result.score) : '';
  const schedHTML = exam.status === 'scheduled' && exam.scheduledTime ? `<div class="exam-card-schedule">${I.calendar} <span>${fmtDt(exam.scheduledTime)}</span></div>` : '';
  const scoreBarHTML = done && result ? `
  <div class="score-bar-wrap">
    <div class="score-bar-labels">
      <span>Your score</span>
      <span style="font-weight:700;color:#C8102E">${result.score}/10</span>
    </div>
    <div class="score-bar-track"><div class="score-bar-fill ${sb}" style="width:${scoreBarW}%"></div></div>
  </div>` : '';
  const btn = done
    ? `<button onclick="navigate('/results/${exam.id}')" class="btn btn-success btn-w-full btn-sm">${I.checkcircle} View Results</button>`
    : exam.status === 'scheduled'
      ? `<button onclick="navigate('/exam/${exam.id}')" class="btn btn-primary btn-w-full btn-sm" style="background:var(--r)">${I.lock} Enter Exam</button>`
      : `<button onclick="navigate('/exam/${exam.id}')" class="btn btn-primary btn-w-full btn-sm">Start Exam ${I.arrow}</button>`;
  return `<div class="exam-card">
  <div class="exam-card-body">
    <div class="exam-card-header">
      <div class="exam-card-badges">
        <span class="badge badge-${exam.category}">${exam.category}</span>
        <span class="badge badge-${exam.status}">${exam.status === 'free' ? '🔓 Free Access' : '🔒 Scheduled'}</span>
        ${done ? `<span class="badge badge-done">${I.checkcircle} Done</span>` : ''}
      </div>
      <span class="exam-card-subject">${esc(exam.subject)}</span>
    </div>
    <div class="exam-card-title">${esc(exam.title)}</div>
    <div class="exam-card-desc">${esc(exam.description)}</div>
    ${schedHTML}
    <div class="exam-card-meta">
      <div class="meta-item">${I.clock} ${exam.duration} min</div>
      <div class="meta-item">${I.book16} ${exam.questions.length} questions</div>
      <div class="meta-item">${I.user} ${exam.totalParticipants}</div>
      <div class="meta-item" style="color:var(--amber)">${I.trophy} Avg ${exam.averageScore}/10</div>
    </div>
    ${scoreBarHTML}
    ${btn}
  </div>
</div>`;
}

function onDashSearch(v) { _dashSearch = v; renderDashboard(); }
function onDashCat(v) { _dashCat = v; renderDashboard(); }
function onDashStatus(v) { _dashStatus = v; renderDashboard(); }

/* =====================================================================
   PAGE: EXAM - START SCREEN
   ===================================================================== */
function renderExamStart(exam) {
  document.getElementById('app').innerHTML = renderTemplate('tmpl-exam-start', {
    examTitle: esc(exam.title),
    examSubject: esc(exam.subject),
    questionsCount: exam.questions.length,
    duration: exam.duration,
    examDescription: esc(exam.description),
    examId: exam.id,
    warn: I.warn
  });
}

/* =====================================================================
   PAGE: EXAM - ACTIVE
   ===================================================================== */
function renderExamActive(exam) {
  const pct = (ES.timeLeft / (exam.duration * 60)) * 100;
  const qs = exam.questions.map((q, qi) => `
  <div class="q-card" id="qcard-${qi}">
    <div class="q-card-head">
      <div class="q-num" id="qnum-${qi}">${qi + 1}</div>
      <p class="q-text">${esc(q.text)}</p>
    </div>
    <div class="q-options">
      ${q.options.map((opt, oi) => `
      <div class="q-opt" id="opt-${qi}-${oi}" onclick="selectOpt(${qi},${oi})">
        <div class="q-radio"><div class="q-radio-dot"></div></div>
        <span>${String.fromCharCode(65 + oi)}. ${esc(opt)}</span>
      </div>`).join('')}
    </div>
  </div>`).join('');

  const navBtns = exam.questions.map((_, qi) => `<div class="q-nav-btn" id="nav-${qi}" onclick="scrollToQ(${qi})">${qi + 1}</div>`).join('');

  document.getElementById('app').innerHTML = renderTemplate('tmpl-exam-active', {
    examTitle: esc(exam.title),
    totalQuestions: exam.questions.length,
    clock: I.clock,
    timeLeftFormatted: fmtTime(ES.timeLeft),
    send: I.send,
    pct,
    questionsHTML: qs,
    navBtnsHTML: navBtns
  });
  startTimer(exam);
}

function scrollToQ(qi) {
  const el = document.getElementById(`qcard-${qi}`);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function selectOpt(qi, oi) {
  if (ES.submitted) return;
  const prev = ES.answers[qi];
  if (prev !== null && prev !== undefined) {
    const prevEl = document.getElementById(`opt-${qi}-${prev}`);
    if (prevEl) prevEl.classList.remove('selected');
  }
  ES.answers[qi] = oi;
  const el = document.getElementById(`opt-${qi}-${oi}`);
  if (el) el.classList.add('selected');
  const card = document.getElementById(`qcard-${qi}`);
  if (card) card.classList.add('answered');
  const num = document.getElementById(`qnum-${qi}`);
  if (num) { num.classList.add('done'); num.innerHTML = I.check14; }
  const nav = document.getElementById(`nav-${qi}`);
  if (nav) nav.classList.add('done');
  updateAnsweredCount();
}

function updateAnsweredCount() {
  const count = ES.answers.filter(a => a !== null && a !== undefined).length;
  const total = ES.answers.length;
  const lbl = document.getElementById('exam-progress-lbl');
  if (lbl) lbl.textContent = `${count}/${total} answered`;
  const bot = document.getElementById('bottom-answered');
  if (bot) bot.textContent = count;
  const botU = document.getElementById('bottom-unanswered');
  if (botU) { const u = total - count; botU.textContent = u > 0 ? `(${u} unanswered)` : ''; }
  const legC = document.getElementById('leg-count');
  if (legC) legC.textContent = count;
  const legU = document.getElementById('leg-unanswered');
  if (legU) legU.textContent = total - count;
}

function startTimer(exam) {
  cleanupTimer();
  ES.interval = setInterval(() => {
    ES.timeLeft--;
    const disp = document.getElementById('timer-txt');
    if (disp) disp.textContent = fmtTime(ES.timeLeft);
    const bar = document.getElementById('timer-bar');
    if (bar) {
      const pct = (ES.timeLeft / (exam.duration * 60)) * 100;
      bar.style.width = pct + '%';
      if (ES.timeLeft < 300) bar.classList.add('urgent');
    }
    const tb = document.getElementById('exam-timer-box');
    if (tb && ES.timeLeft < 300) tb.classList.add('urgent');
    if (ES.timeLeft <= 0) { cleanupTimer(); doSubmitExam(exam, true); }
  }, 1000);
}

function showSubmitModal() {
  const exam = getExamById(ES.examId);
  const answered = ES.answers.filter(a => a !== null && a !== undefined).length;
  const unanswered = exam.questions.length - answered;
  removeModal();
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'submit-modal';
  overlay.innerHTML = `
  <div class="modal-card">
    <div class="modal-head">
      <div class="modal-icon modal-icon-amber">${I.warn20}</div>
      <div class="modal-title">Submit Exam?</div>
    </div>
    <p style="font-size:.875rem;color:var(--gray-500);margin-bottom:8px">
      You have answered <strong style="color:var(--gray-800)">${answered}</strong> out of <strong style="color:var(--gray-800)">${exam.questions.length}</strong> questions.
    </p>
    ${unanswered > 0 ? `<p style="font-size:.875rem;color:#d97706;margin-bottom:8px">⚠️ ${unanswered} question(s) are unanswered. Unanswered questions will be marked incorrect.</p>` : ''}
    <p style="font-size:.875rem;color:var(--gray-500);margin-bottom:24px">This action cannot be undone.</p>
    <div style="display:flex;gap:12px">
      <button class="btn btn-secondary btn-w-full" onclick="removeModal()">Continue Exam</button>
      <button class="btn btn-primary btn-w-full" onclick="confirmSubmit()">Submit</button>
    </div>
  </div>`;
  document.body.appendChild(overlay);
}

function removeModal() {
  const m = document.getElementById('submit-modal');
  if (m) m.remove();
}

function confirmSubmit() {
  removeModal();
  const exam = getExamById(ES.examId);
  doSubmitExam(exam, false);
}

function doSubmitExam(exam, timedOut) {
  if (ES.submitted) return;
  ES.submitted = true;
  cleanupTimer();
  const user = getUser();
  const correct = ES.answers.filter((a, i) => a === exam.questions[i].correctAnswer).length;
  const score = Math.round((correct / exam.questions.length) * 100) / 10;
  const timeSpent = exam.duration * 60 - ES.timeLeft;
  const results = getResults();
  const nr = {
    id: `r_${Date.now()}`, examId: exam.id, userId: user.id,
    answers: [...ES.answers], score, totalQuestions: exam.questions.length,
    correctAnswers: correct, completedAt: new Date().toISOString(),
    timeSpent, status: timedOut ? 'incomplete' : 'completed'
  };
  saveResults([...results, nr]);
  if (timedOut) {
    document.getElementById('app').innerHTML = renderTemplate('tmpl-timeup', { clock24: I.clock24 });
    setTimeout(() => navigate(`/results/${exam.id}`), 3000);
  } else {
    navigate(`/results/${exam.id}`);
  }
}

function onExamStart(examId) {
  const exam = getExamById(examId);
  ES = { started: true, submitted: false, answers: new Array(exam.questions.length).fill(null), timeLeft: exam.duration * 60, interval: null, examId };
  renderExamActive(exam);
}

/* =====================================================================
   PAGE: RESULTS
   ===================================================================== */
function renderResults(examId) {
  const user = getUser();
  const exam = getExamById(examId);
  const result = getResultForExam(examId, user.id);
  if (!exam || !result) {
    document.getElementById('app').innerHTML = renderNavbar() + renderTemplate('tmpl-no-results');
    return;
  }
  const pct = Math.round((result.correctAnswers / result.totalQuestions) * 100);
  const mins = Math.floor(result.timeSpent / 60);
  const secs = result.timeSpent % 60;
  const g = gradeInfo(result.score);

  const chartData = [
    { label: 'Correct', value: result.correctAnswers, fill: '#22c55e' },
    { label: 'Incorrect', value: result.totalQuestions - result.correctAnswers, fill: '#ef4444' },
  ];
  const maxV = Math.max(...chartData.map(d => d.value), 1);
  const barsHTML = chartData.map(d => `
  <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;justify-content:flex-end">
    <span style="font-size:.75rem;color:var(--gray-600);font-weight:600">${d.value}</span>
    <div style="width:60%;border-radius:4px 4px 0 0;height:${(d.value/maxV)*100}px;min-height:2px;background:${d.fill}"></div>
    <span style="font-size:.75rem;color:var(--gray-500)">${d.label}</span>
  </div>`).join('');

  const qReview = exam.questions.map((q, qi) => {
    const ua = result.answers[qi];
    const isCorrect = ua === q.correctAnswer;
    const opts = q.options.map((opt, oi) => {
      let cls = 'review-opt neutral';
      if (oi === q.correctAnswer) cls = 'review-opt correct';
      if (oi === ua && !isCorrect) cls = 'review-opt wrong';
      return `<div class="${cls}">
        <span style="font-weight:600">${String.fromCharCode(65 + oi)}.</span>
        <span>${esc(opt)}</span>
        ${oi === q.correctAnswer ? `<span style="margin-left:auto">✓</span>` : ''}
        ${oi === ua && !isCorrect ? `<span style="margin-left:auto">✗</span>` : ''}
      </div>`;
    }).join('');
    return `<div class="review-q ${isCorrect ? 'correct' : 'wrong'}">
      <div class="review-q-head">
        <div class="review-q-icon ${isCorrect ? 'c' : 'w'}" style="color:#fff">${isCorrect ? I.checkcircle : I.xcircle}</div>
        <p class="review-q-text"><span style="color:var(--gray-400)">Q${qi + 1}.</span> ${esc(q.text)}</p>
      </div>
      <div class="review-opts-grid">${opts}</div>
      ${ua === null ? `<p class="unanswered-note">⚠️ Not answered — correct answer: ${String.fromCharCode(65 + q.correctAnswer)}. ${esc(q.options[q.correctAnswer])}</p>` : ''}
      ${q.explanation ? `<div class="review-exp">💡 <strong>Explanation:</strong> ${esc(q.explanation)}</div>` : ''}
    </div>`;
  }).join('');

  // build performance rows html
  const perfRows = `
        <div class="perf-row">
          <div class="perf-labels">
            <span style="color:var(--gray-500)">Correct Answers</span>
            <span style="color:#16a34a;font-weight:600">${result.correctAnswers}/${result.totalQuestions}</span>
          </div>
          <div class="perf-track"><div class="perf-fill" style="width:${(result.correctAnswers/result.totalQuestions)*100}%;background:#22c55e"></div></div>
        </div>
        <div class="perf-row">
          <div class="perf-labels">
            <span style="color:var(--gray-500)">Wrong Answers</span>
            <span style="color:#ef4444;font-weight:600">${result.totalQuestions-result.correctAnswers}/${result.totalQuestions}</span>
          </div>
          <div class="perf-track"><div class="perf-fill" style="width:${((result.totalQuestions-result.correctAnswers)/result.totalQuestions)*100}%;background:#f87171"></div></div>
        </div>
        <div style="padding-top:12px;border-top:1px solid var(--gray-100)">
          <div style="display:flex;justify-content:space-between;font-size:.875rem;margin-bottom:8px">
            <span style="color:var(--gray-500)">Status</span>
            <span style="font-weight:600;color:${result.status==='completed'?'#16a34a':'#d97706'}">${result.status==='completed'?'✓ Completed':'⏱ Auto-submitted'}</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:.875rem">
            <span style="color:var(--gray-500)">Submitted</span>
            <span style="color:var(--gray-700)">${fmtDt(result.completedAt)}</span>
          </div>
        </div>
      `;

  document.getElementById('app').innerHTML = renderTemplate('tmpl-results', {
    navbar: renderNavbar(),
    examTitle: esc(exam.title),
    examSubject: esc(exam.subject),
    examCategory: exam.category,
    gradeBg: g.bg,
    gradeRing: g.ring,
    gradeColor: g.color,
    score: result.score,
    gradeLabel: g.label,
    trophy24: I.trophy24,
    checkcircle24: I.checkcircle24,
    barchart2: I.barchart2,
    clock24: I.clock24,
    pct,
    mins,
    secs: String(secs).padStart(2,'0'),
    barsHTML,
    perfRows,
    qReview,
    home: I.home
  });
}

/* =====================================================================
   PAGE: ADMIN LOGIN
   ===================================================================== */
function renderAdminLogin() {
  document.getElementById('app').innerHTML = renderTemplate('tmpl-admin-login', {
    shield: I.shield,
    book: I.book,
    eye: I.eye
  });
}

function fillAdminLogin() {
  document.getElementById('al-user').value = 'admin';
  document.getElementById('al-pass').value = 'admin123';
}

function onAdminLoginSubmit(e) {
  e.preventDefault();
  const u = document.getElementById('al-user').value.trim();
  const p = document.getElementById('al-pass').value;
  let ok = true;
  if (!u) { setErr('al-user-err', 'Username is required.'); ok = false; } else clrErr('al-user-err');
  if (!p) { setErr('al-pass-err', 'Password is required.'); ok = false; } else clrErr('al-pass-err');
  if (!ok) return;
  const btn = document.getElementById('admin-login-btn');
  btn.disabled = true; btn.textContent = 'Signing in…';
  setTimeout(() => {
    const res = doLogin(u, p);
    btn.disabled = false; btn.textContent = 'Sign In as Admin';
    if (res.success) {
      if (res.user.role !== 'admin') { doLogout(); document.getElementById('admin-login-alert').innerHTML = `<div class="alert-box alert-error">${I.alert} This account does not have administrator privileges.</div>`; }
      else navigate('/admin/dashboard');
    } else {
      document.getElementById('admin-login-alert').innerHTML = `<div class="alert-box alert-error">${I.alert} ${esc(res.message)}</div>`;
    }
  }, 600);
}

/* =====================================================================
   ADMIN LAYOUT
   ===================================================================== */
let _adminSection = 'dashboard';

const ADMIN_NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'exams', label: 'Manage Exams', icon: 'book16' },
  { id: 'statistics', label: 'Statistics', icon: 'barchart3' },
  { id: 'students', label: 'Student Results', icon: 'grad' },
  { id: 'users', label: 'Manage Users', icon: 'users' },
];

function renderAdmin(section) {
  _adminSection = section;
  const user = getUser();
  const navLinks = ADMIN_NAV.map(n => `
  <button class="admin-nav-link ${section === n.id ? 'active' : ''}" onclick="navigate('/admin/${n.id}')">
    ${I[n.icon]} ${n.label}
  </button>`).join('');

  document.getElementById('app').innerHTML = `
<div class="admin-wrap">
  <aside class="admin-sidebar">
    <div class="admin-sidebar-logo">
      <div class="admin-logo-icon">${I.book16}</div>
      <div>
        <div class="admin-logo-title">PTIT Admin</div>
        <div class="admin-logo-sub">Online Test System</div>
      </div>
    </div>
    <nav class="admin-nav">${navLinks}</nav>
    <div class="admin-sidebar-foot">
      <div class="admin-sidebar-user-name">${user ? esc(user.fullName) : ''}</div>
      <div class="admin-sidebar-user-email">${user ? esc(user.email) : ''}</div>
      <button class="btn btn-secondary btn-w-full btn-sm" onclick="onLogout()">${I.logout} Logout</button>
    </div>
  </aside>
  <div class="admin-main">
    <div class="admin-mobile-header">
      <button class="admin-mobile-header-btn" onclick="toggleAdminMobileMenu()">${I.menu}</button>
      <span style="font-weight:700">PTIT Admin</span>
      <button class="admin-mobile-header-btn" onclick="onLogout()">${I.logout}</button>
    </div>
    <div id="admin-mobile-nav" style="display:none;background:var(--rd);padding:12px 16px">
      ${ADMIN_NAV.map(n => `<button onclick="navigate('/admin/${n.id}');closeMobileNav()" style="display:flex;align-items:center;gap:8px;color:#fecdd3;padding:8px 0;font-size:.875rem;background:none;border:none;cursor:pointer;width:100%;text-align:left">${I[n.icon]} ${n.label}</button>`).join('')}
    </div>
    <div class="admin-content-area" id="admin-content">
      ${renderAdminSection(section)}
    </div>
  </div>
</div>`;
}

function toggleAdminMobileMenu() {
  const nav = document.getElementById('admin-mobile-nav');
  if (nav) nav.style.display = nav.style.display === 'none' ? 'block' : 'none';
}
function closeMobileNav() {
  const nav = document.getElementById('admin-mobile-nav');
  if (nav) nav.style.display = 'none';
}

function renderAdminSection(s) {
  switch (s) {
    case 'dashboard': return adminDashboard();
    case 'exams': return adminExams();
    case 'statistics': return adminStats();
    case 'students': return adminStudentResults();
    case 'users': return adminUsers();
    default: return adminDashboard();
  }
}

/* ===== ADMIN DASHBOARD ===== */
function adminDashboard() {
  const users = getUsers(); const exams = getExams(); const results = getResults();
  const students = users.filter(u => u.role === 'student');
  const totalA = results.length;
  const completedR = results.filter(r => r.status === 'completed');
  const compRate = totalA > 0 ? Math.round((completedR.length / totalA) * 100) : 0;
  const avgScore = results.length > 0 ? (results.reduce((s, r) => s + r.score, 0) / results.length).toFixed(1) : '0.0';
  const recentR = [...results].sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt)).slice(0, 8);

  const stats = [
    { label: 'Total Students', val: students.length, icon: 'users20', col: '#2563eb', bg: '#eff6ff' },
    { label: 'Total Exams', val: exams.length, icon: 'book16', col: '#C8102E', bg: '#fef2f2' },
    { label: 'Exam Attempts', val: totalA, icon: 'trending', col: '#7c3aed', bg: '#f3e8ff' },
    { label: 'Completion Rate', val: `${compRate}%`, icon: 'checkcircle20', col: '#16a34a', bg: '#f0fdf4' },
  ];

  const recentRows = recentR.map(r => {
    const st = users.find(u => u.id === r.userId);
    const ex = exams.find(e => e.id === r.examId);
    return `<tr>
      <td><div style="font-weight:500;color:var(--gray-800)">${st ? esc(st.fullName) : 'Unknown'}</div><div style="color:var(--gray-400);font-size:.75rem">${st?.studentId || ''}</div></td>
      <td style="font-size:.75rem;max-width:140px"><div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${ex ? esc(ex.title) : 'Unknown'}</div></td>
      <td><span style="font-weight:700;color:${r.score>=7?'#16a34a':r.score>=5?'#d97706':'#ef4444'}">${r.score}/10</span></td>
      <td><span class="badge ${r.status==='completed'?'badge-completed':'badge-incomplete'}">${r.status==='completed'?'Completed':'Auto-submitted'}</span></td>
      <td style="color:var(--gray-400);font-size:.75rem">${fmtDate(r.completedAt)}</td>
    </tr>`;
  }).join('');

  const examOverview = exams.slice(0, 5).map(ex => {
    const exR = results.filter(r => r.examId === ex.id);
    const avg = exR.length > 0 ? (exR.reduce((s, r) => s + r.score, 0) / exR.length).toFixed(1) : '—';
    return `<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
      <div style="width:8px;height:8px;border-radius:50%;background:${ex.status==='free'?'#4ade80':'#fbbf24'};flex-shrink:0"></div>
      <div style="flex:1;min-width:0">
        <p style="font-size:.875rem;font-weight:500;color:var(--gray-800);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(ex.title)}</p>
        <p style="font-size:.75rem;color:var(--gray-400)">${ex.category} • ${exR.length} attempts</p>
      </div>
      <div style="text-align:right;flex-shrink:0">
        <div style="font-size:.875rem;font-weight:600;color:var(--gray-800)">${avg !== '—' ? `${avg}/10` : '—'}</div>
        <div style="font-size:.75rem;color:var(--gray-400)">avg</div>
      </div>
    </div>`;
  }).join('');

  const avgTime = results.length > 0 ? Math.round(results.reduce((s, r) => s + r.timeSpent, 0) / results.length / 60) : 0;

  return `
  <div class="admin-page-header">
    <div><div class="admin-page-title">Admin Dashboard</div><div class="admin-page-sub">Overview of the PTIT Online Test System</div></div>
    <button class="btn btn-primary btn-sm" onclick="navigate('/admin/exams/create')">${I.pluscircle} New Exam</button>
  </div>
  <div class="admin-stats-grid">
    ${stats.map(s => `<div class="admin-stat-card">
      <div class="admin-stat-icon" style="background:${s.bg};color:${s.col}">${I[s.icon]}</div>
      <div class="admin-stat-val" style="color:${s.col}">${s.val}</div>
      <div class="admin-stat-lbl">${s.label}</div>
    </div>`).join('')}
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:24px">
    <div class="admin-panel">
      <div class="admin-panel-header">
        <div class="admin-panel-title" style="margin-bottom:0">Exams Overview</div>
        <button class="auth-link" onclick="navigate('/admin/exams')">Manage ${I.arrow}</button>
      </div>
      <div style="margin-top:16px">${examOverview || '<p style="color:var(--gray-400);font-size:.875rem">No exams yet.</p>'}</div>
    </div>
    <div class="admin-panel">
      <div class="admin-panel-title">Performance Metrics</div>
      <div class="perf-row">
        <div class="perf-labels"><span style="color:var(--gray-500)">Overall Average Score</span><span style="font-weight:600;color:var(--gray-800)">${avgScore}/10</span></div>
        <div class="perf-track"><div class="perf-fill" style="width:${parseFloat(avgScore)*10}%;background:#C8102E"></div></div>
      </div>
      <div class="perf-row">
        <div class="perf-labels"><span style="color:var(--gray-500)">Completion Rate</span><span style="font-weight:600;color:var(--gray-800)">${compRate}%</span></div>
        <div class="perf-track"><div class="perf-fill" style="width:${compRate}%;background:#22c55e"></div></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px">
        <div style="background:var(--gray-50);border-radius:12px;padding:12px;text-align:center">
          <div style="color:#f59e0b;margin-bottom:4px">${I.trophy20}</div>
          <div style="font-size:1.125rem;font-weight:700;color:var(--gray-800)">${avgScore}</div>
          <div style="font-size:.75rem;color:var(--gray-400)">Avg Score</div>
        </div>
        <div style="background:var(--gray-50);border-radius:12px;padding:12px;text-align:center">
          <div style="color:#3b82f6;margin-bottom:4px">${I.clock18}</div>
          <div style="font-size:1.125rem;font-weight:700;color:var(--gray-800)">${avgTime}m</div>
          <div style="font-size:.75rem;color:var(--gray-400)">Avg Time</div>
        </div>
      </div>
    </div>
  </div>
  <div class="admin-panel">
    <div class="admin-panel-header">
      <div class="admin-panel-title" style="margin-bottom:0">Recent Activity</div>
      <button class="auth-link" onclick="navigate('/admin/students')">View All ${I.arrow}</button>
    </div>
    <div style="overflow-x:auto;margin-top:16px">
      <table class="admin-table">
        <thead><tr><th>Student</th><th>Exam</th><th>Score</th><th>Status</th><th>Date</th></tr></thead>
        <tbody>${recentRows || '<tr><td colspan="5" style="text-align:center;color:var(--gray-400);padding:24px">No activity yet.</td></tr>'}</tbody>
      </table>
    </div>
  </div>`;
}

/* ===== ADMIN EXAMS ===== */
let _examSearch = '', _examCatFilter = 'All';

function adminExams() {
  const exams = getExams(); const results = getResults();
  const filtered = exams.filter(e => {
    const q = _examSearch.toLowerCase();
    const ms = !q || e.title.toLowerCase().includes(q) || e.subject.toLowerCase().includes(q);
    const mc = _examCatFilter === 'All' || e.category === _examCatFilter;
    return ms && mc;
  });
  const rows = filtered.map(exam => {
    const eR = results.filter(r => r.examId === exam.id);
    const avg = eR.length > 0 ? (eR.reduce((s, r) => s + r.score, 0) / eR.length).toFixed(1) : '—';
    const avgCol = avg !== '—' ? (parseFloat(avg) >= 7 ? '#16a34a' : parseFloat(avg) >= 5 ? '#d97706' : '#ef4444') : 'var(--gray-400)';
    return `<tr>
      <td><div style="font-weight:500;color:var(--gray-800)">${esc(exam.title)}</div><div style="color:var(--gray-400);font-size:.75rem">${esc(exam.subject)}</div></td>
      <td><span class="badge badge-${exam.category}">${exam.category}</span></td>
      <td><span style="display:flex;align-items:center;gap:6px;font-size:.75rem;font-weight:600;color:${exam.status==='free'?'#16a34a':'#d97706'}">${exam.status==='free'?I.unlock:I.lock}${exam.status==='free'?'Free':'Scheduled'}</span></td>
      <td style="font-size:.75rem;color:var(--gray-600)">${I.book16} ${exam.questions.length}</td>
      <td style="font-size:.75rem;color:var(--gray-600)">${I.clock} ${exam.duration} min</td>
      <td style="font-size:.75rem;color:var(--gray-600)">${I.user} ${eR.length}</td>
      <td style="font-weight:700;color:${avgCol}">${avg !== '—' ? `${avg}/10` : '—'}</td>
      <td class="r">
        <div class="tbl-actions r">
          <button class="btn btn-xs" style="background:#e0e7ff;color:#1d4ed8" onclick="navigate('/admin/exams/${exam.id}/edit')">${I.edit} Edit</button>
          <button class="btn btn-xs btn-outline-red" onclick="adminDeleteExamConfirm('${exam.id}','${esc(exam.title).replace(/'/g,"\\'")}')"> ${I.trash} Delete</button>
        </div>
      </td>
    </tr>`;
  }).join('');
  return `
  <div class="admin-page-header">
    <div><div class="admin-page-title">Manage Exams</div><div class="admin-page-sub">${exams.length} total exams</div></div>
    <button class="btn btn-primary btn-sm" onclick="navigate('/admin/exams/create')">${I.pluscircle} Add New Exam</button>
  </div>
  <div class="admin-panel" style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:24px;padding:16px">
    <div class="search-input-wrap" style="flex:1;min-width:200px">
      <span class="search-icon">${I.search}</span>
      <input class="search-input" placeholder="Search by title or subject…" value="${esc(_examSearch)}" oninput="_examSearch=this.value;refreshAdminContent()"/>
    </div>
    <select class="filter-select" onchange="_examCatFilter=this.value;refreshAdminContent()">
      ${['All','Practice','Quiz','Midterm','Final'].map(c => `<option value="${c}" ${_examCatFilter===c?'selected':''}>${c}</option>`).join('')}
    </select>
  </div>
  <div class="admin-table-card">
    <div style="overflow-x:auto">
      <table class="admin-table">
        <thead><tr><th>Exam</th><th>Category</th><th>Access</th><th>Questions</th><th>Duration</th><th>Attempts</th><th>Avg Score</th><th class="r">Actions</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="8" style="text-align:center;padding:48px;color:var(--gray-400)"><div style="opacity:.3;margin-bottom:8px">${I.book}</div><p>No exams found.</p></td></tr>`}</tbody>
      </table>
    </div>
  </div>`;
}

function refreshAdminContent() {
  const el = document.getElementById('admin-content');
  if (el) el.innerHTML = renderAdminSection(_adminSection);
}

function adminDeleteExamConfirm(id, title) {
  removeModal();
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay'; overlay.id = 'submit-modal';
  overlay.innerHTML = `<div class="modal-card">
    <div class="modal-head">
      <div class="modal-icon modal-icon-red">${I.warn20}</div>
      <div class="modal-title">Delete Exam?</div>
    </div>
    <p style="font-size:.875rem;color:var(--gray-500);margin-bottom:24px">Are you sure you want to delete "<strong>${esc(title)}</strong>"? This action cannot be undone.</p>
    <div style="display:flex;gap:12px">
      <button class="btn btn-secondary btn-w-full" onclick="removeModal()">Cancel</button>
      <button class="btn btn-danger btn-w-full" onclick="adminDeleteExamDo('${id}')">Delete</button>
    </div>
  </div>`;
  document.body.appendChild(overlay);
}

function adminDeleteExamDo(id) {
  removeModal();
  saveExams(getExams().filter(e => e.id !== id));
  navigate('/admin/exams');
}

/* ===== ADMIN EXAM FORM ===== */
let _formQuestions = [];

function renderAdminExamForm(examId) {
  const isEdit = !!examId;
  const exam = isEdit ? getExamById(examId) : null;
  const user = getUser();

  if (isEdit && exam) {
    _formQuestions = exam.questions.map(q => ({ ...q, options: [...q.options] }));
  } else {
    _formQuestions = [newQuestion()];
  }

  const navLinks = ADMIN_NAV.map(n => `<button class="admin-nav-link ${n.id==='exams'?'active':''}" onclick="navigate('/admin/${n.id}')">${I[n.icon]} ${n.label}</button>`).join('');

  document.getElementById('app').innerHTML = `
<div class="admin-wrap">
  <aside class="admin-sidebar">
    <div class="admin-sidebar-logo">
      <div class="admin-logo-icon">${I.book16}</div>
      <div><div class="admin-logo-title">PTIT Admin</div><div class="admin-logo-sub">Online Test System</div></div>
    </div>
    <nav class="admin-nav">${navLinks}</nav>
    <div class="admin-sidebar-foot">
      <div class="admin-sidebar-user-name">${user ? esc(user.fullName) : ''}</div>
      <div class="admin-sidebar-user-email">${user ? esc(user.email) : ''}</div>
      <button class="btn btn-secondary btn-w-full btn-sm" onclick="onLogout()">${I.logout} Logout</button>
    </div>
  </aside>
  <div class="admin-main">
    <div class="admin-mobile-header">
      <button class="admin-mobile-header-btn" onclick="navigate('/admin/exams')">${I.arrowleft}</button>
      <span style="font-weight:700">${isEdit ? 'Edit Exam' : 'Create Exam'}</span>
      <div></div>
    </div>
    <div class="admin-content-area">
      <div id="form-saved" style="display:none;align-items:center;justify-content:center;min-height:200px">
        <div style="text-align:center">
          <div style="background:#dcfce7;border-radius:50%;width:64px;height:64px;display:flex;align-items:center;justify-content:center;margin:0 auto 12px;color:#16a34a">${I.checkcircle24}</div>
          <p style="font-weight:600;color:var(--gray-800)">${isEdit ? 'Exam updated!' : 'Exam created!'}</p>
          <p style="color:var(--gray-400);font-size:.875rem">Redirecting…</p>
        </div>
      </div>
      <div id="exam-form-inner">
        <div style="display:flex;align-items:center;gap:16px;margin-bottom:24px">
          <button onclick="navigate('/admin/exams')" style="background:none;border:none;cursor:pointer;color:var(--gray-400)" title="Back">${I.arrowleft}</button>
          <div>
            <div class="admin-page-title">${isEdit ? 'Edit Exam' : 'Create New Exam'}</div>
            <div class="admin-page-sub">${isEdit ? 'Update exam details and questions' : 'Add a new exam to the system'}</div>
          </div>
        </div>
        <div id="form-errors"></div>
        <div class="admin-panel">
          <div class="admin-panel-title">Exam Information</div>
          <div class="admin-form-grid">
            <div class="field-group admin-form-full">
              <label class="field-label">Exam Title *</label>
              <input id="ef-title" type="text" class="field-input" placeholder="e.g., Introduction to Programming - Midterm" value="${exam ? esc(exam.title) : ''}"/>
            </div>
            <div class="field-group admin-form-full">
              <label class="field-label">Description</label>
              <textarea id="ef-desc" class="field-input" rows="2" style="resize:vertical">${exam ? esc(exam.description) : ''}</textarea>
            </div>
            <div class="field-group">
              <label class="field-label">Subject Code *</label>
              <input id="ef-subject" type="text" class="field-input" placeholder="e.g., CSE101" value="${exam ? esc(exam.subject) : ''}"/>
            </div>
            <div class="field-group">
              <label class="field-label">Duration (minutes)</label>
              <input id="ef-duration" type="number" class="field-input" min="5" max="240" value="${exam ? exam.duration : 30}"/>
            </div>
            <div class="field-group">
              <label class="field-label">Category</label>
              <select id="ef-category" class="field-input">
                ${['Practice','Quiz','Midterm','Final'].map(c => `<option value="${c}" ${exam && exam.category===c ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
            </div>
            <div class="field-group">
              <label class="field-label">Access Type</label>
              <select id="ef-status" class="field-input" onchange="toggleSchedFields()">
                <option value="free" ${!exam || exam.status==='free' ? 'selected' : ''}>Free Access</option>
                <option value="scheduled" ${exam && exam.status==='scheduled' ? 'selected' : ''}>Scheduled</option>
              </select>
            </div>
            <div id="sched-fields" style="${exam && exam.status==='scheduled' ? '' : 'display:none'};grid-column:span 2">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
                <div class="field-group">
                  <label class="field-label">Start Time</label>
                  <input id="ef-sched" type="datetime-local" class="field-input" value="${exam && exam.scheduledTime ? exam.scheduledTime.slice(0,16) : ''}"/>
                </div>
                <div class="field-group">
                  <label class="field-label">End Time</label>
                  <input id="ef-end" type="datetime-local" class="field-input" value="${exam && exam.endTime ? exam.endTime.slice(0,16) : ''}"/>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="admin-panel">
          <div class="admin-panel-header">
            <div>
              <div class="admin-panel-title" style="margin-bottom:2px">Questions (<span id="q-count">${_formQuestions.length}</span>)</div>
              <div style="font-size:.75rem;color:var(--gray-400)">Each question has 4 answer choices</div>
            </div>
            <div style="display:flex;gap:8px">
              <button class="btn btn-primary btn-xs" onclick="addFormQuestion()">${I.pluscircle} Add Question</button>
            </div>
          </div>
          <div id="questions-list">${_formQuestions.map((q, i) => questionFormBlock(q, i)).join('')}</div>
          <button class="add-q-dashed" onclick="addFormQuestion()">${I.pluscircle} Add Another Question</button>
        </div>
        <div style="display:flex;gap:16px">
          <button class="btn btn-secondary btn-w-full" onclick="navigate('/admin/exams')">Cancel</button>
          <button class="btn btn-primary btn-w-full" onclick="saveExamForm('${examId || ''}',${isEdit})">${I.save} ${isEdit ? 'Update Exam' : 'Create Exam'}</button>
        </div>
      </div>
    </div>
  </div>
</div>`;
}

function toggleSchedFields() {
  const val = document.getElementById('ef-status').value;
  const fields = document.getElementById('sched-fields');
  if (fields) fields.style.display = val === 'scheduled' ? '' : 'none';
}

function newQuestion() { return { id: `q_${Date.now()}_${Math.random().toString(36).slice(2)}`, text: '', options: ['','','',''], correctAnswer: 0, explanation: '' }; }

function questionFormBlock(q, qi) {
  return `<div class="q-form-block" id="qfb-${qi}">
  <div class="q-form-head">
    <div style="display:flex;align-items:center;gap:8px">
      <div class="q-form-num">${qi + 1}</div>
      <span style="font-size:.75rem;color:var(--gray-500)">Question ${qi + 1}</span>
    </div>
    <div style="display:flex;align-items:center;gap:4px">
      <button onclick="moveFormQ(${qi},-1)" ${qi===0?'disabled':''} style="background:none;border:none;cursor:pointer;color:${qi===0?'var(--gray-300)':'var(--gray-400)'};padding:4px">${I.chevup}</button>
      <button onclick="moveFormQ(${qi},1)" ${qi===_formQuestions.length-1?'disabled':''} style="background:none;border:none;cursor:pointer;color:${qi===_formQuestions.length-1?'var(--gray-300)':'var(--gray-400)'};padding:4px">${I.chevdown}</button>
      <button onclick="removeFormQ(${qi})" style="background:none;border:none;cursor:pointer;color:#f87171;padding:4px">${I.trash16}</button>
    </div>
  </div>
  <textarea id="qt-${qi}" class="field-input" rows="2" placeholder="Enter question text…" style="resize:vertical;margin-bottom:12px" oninput="_formQuestions[${qi}].text=this.value">${esc(q.text)}</textarea>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">
    ${q.options.map((opt, oi) => `
    <div class="q-opt-row">
      <button class="q-correct-btn ${q.correctAnswer===oi?'selected':''}" id="qcb-${qi}-${oi}" onclick="setCorrectOpt(${qi},${oi})">
        <div class="q-correct-inner"></div>
      </button>
      <span style="font-size:.75rem;font-weight:600;color:var(--gray-500);flex-shrink:0">${String.fromCharCode(65+oi)}.</span>
      <input type="text" class="field-input" style="flex:1;padding:6px 10px;font-size:.8125rem;border-color:${q.correctAnswer===oi?'#86efac':'var(--gray-200)'};background:${q.correctAnswer===oi?'#f0fdf4':'var(--gray-50)'}" placeholder="Option ${String.fromCharCode(65+oi)}" value="${esc(opt)}" oninput="_formQuestions[${qi}].options[${oi}]=this.value" id="qo-${qi}-${oi}"/>
    </div>`).join('')}
  </div>
  <p style="font-size:.75rem;color:var(--gray-400);margin-bottom:8px">● Click a circle to mark the correct answer (currently: <strong style="color:#16a34a">${String.fromCharCode(65+q.correctAnswer)}</strong>)</p>
  <input type="text" class="field-input" style="font-size:.8125rem;padding:6px 10px" placeholder="Explanation (optional) — shown to students after exam" value="${esc(q.explanation||'')}" oninput="_formQuestions[${qi}].explanation=this.value" id="qexp-${qi}"/>
</div>`;
}

function rebuildQuestionsList() {
  const el = document.getElementById('questions-list');
  if (el) el.innerHTML = _formQuestions.map((q, i) => questionFormBlock(q, i)).join('');
  const cnt = document.getElementById('q-count');
  if (cnt) cnt.textContent = _formQuestions.length;
}

function addFormQuestion() { _formQuestions.push(newQuestion()); rebuildQuestionsList(); }

function removeFormQ(qi) {
  if (_formQuestions.length <= 1) { alert('At least one question is required.'); return; }
  _formQuestions.splice(qi, 1);
  rebuildQuestionsList();
}

function moveFormQ(qi, dir) {
  const t = qi + dir;
  if (t < 0 || t >= _formQuestions.length) return;
  [_formQuestions[qi], _formQuestions[t]] = [_formQuestions[t], _formQuestions[qi]];
  rebuildQuestionsList();
}

function setCorrectOpt(qi, oi) {
  _formQuestions[qi].correctAnswer = oi;
  rebuildQuestionsList();
}

function saveExamForm(examId, isEdit) {
  const title = document.getElementById('ef-title').value.trim();
  const desc = document.getElementById('ef-desc').value.trim();
  const subject = document.getElementById('ef-subject').value.trim();
  const duration = parseInt(document.getElementById('ef-duration').value) || 0;
  const category = document.getElementById('ef-category').value;
  const status = document.getElementById('ef-status').value;
  const sched = document.getElementById('ef-sched')?.value || '';
  const end = document.getElementById('ef-end')?.value || '';

  const errs = [];
  if (!title) errs.push('Title is required.');
  if (!subject) errs.push('Subject code is required.');
  if (duration < 5) errs.push('Duration must be at least 5 minutes.');
  if (_formQuestions.length === 0) errs.push('At least one question is required.');
  _formQuestions.forEach((q, i) => {
    if (!q.text.trim()) errs.push(`Question ${i+1}: text is required.`);
    q.options.forEach((opt, oi) => { if (!opt.trim()) errs.push(`Question ${i+1}: Option ${String.fromCharCode(65+oi)} is required.`); });
  });

  const errEl = document.getElementById('form-errors');
  if (errs.length) {
    errEl.innerHTML = `<div class="alert-box alert-error" style="flex-direction:column;align-items:flex-start;margin-bottom:24px"><div style="display:flex;align-items:center;gap:8px;font-weight:600;margin-bottom:8px">${I.alert} Please fix the following errors:</div><ul style="list-style:disc inside;font-size:.875rem">${errs.map(e => `<li>${esc(e)}</li>`).join('')}</ul></div>`;
    errEl.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  errEl.innerHTML = '';

  const exams = getExams();
  const oldExam = isEdit ? exams.find(e => e.id === examId) : null;
  const examData = {
    id: isEdit ? examId : `exam_${Date.now()}`,
    title, description: desc, subject, category, status,
    scheduledTime: status === 'scheduled' ? sched : undefined,
    endTime: status === 'scheduled' ? end : undefined,
    duration, questions: [..._formQuestions],
    totalParticipants: oldExam ? oldExam.totalParticipants : 0,
    completionRate: oldExam ? oldExam.completionRate : 0,
    averageScore: oldExam ? oldExam.averageScore : 0,
    createdAt: oldExam ? oldExam.createdAt : new Date().toISOString().split('T')[0],
  };

  if (isEdit) { saveExams(exams.map(e => e.id === examId ? examData : e)); }
  else { saveExams([...exams, examData]); }

  const inner = document.getElementById('exam-form-inner');
  if (inner) inner.style.display = 'none';
  const saved = document.getElementById('form-saved');
  if (saved) saved.style.display = 'flex';
  setTimeout(() => navigate('/admin/exams'), 1500);
}

/* ===== ADMIN USERS ===== */
let _userSearch = '', _editingUser = null, _userForm = {};

function adminUsers() {
  const users = getUsers(); const results = getResults();
  const students = users.filter(u => u.role === 'student');
  const filtered = students.filter(s => {
    const q = _userSearch.toLowerCase();
    return !q || s.fullName.toLowerCase().includes(q) || (s.studentId||'').toLowerCase().includes(q) || s.username.toLowerCase().includes(q);
  });

  const rows = filtered.map(s => {
    const sR = results.filter(r => r.userId === s.id);
    const avg = sR.length > 0 ? (sR.reduce((a, r) => a + r.score, 0) / sR.length).toFixed(1) : '—';
    const avgCol = avg !== '—' ? (parseFloat(avg) >= 7 ? '#16a34a' : parseFloat(avg) >= 5 ? '#d97706' : '#ef4444') : 'var(--gray-400)';
    return `<tr>
      <td>
        <div style="display:flex;align-items:center;gap:8px">
          <div style="background:#e0e7ff;border-radius:50%;width:32px;height:32px;display:flex;align-items:center;justify-content:center;color:#1d4ed8;flex-shrink:0">${I.user16}</div>
          <div><div style="font-weight:500;color:var(--gray-800)">${esc(s.fullName)}</div><div style="color:var(--gray-400);font-size:.75rem">@${esc(s.username)}</div></div>
        </div>
      </td>
      <td style="font-size:.75rem;color:var(--gray-600)">${esc(s.studentId||'—')}</td>
      <td style="font-size:.75rem;color:var(--gray-500)">${esc(s.email)}</td>
      <td style="font-size:.75rem;color:var(--gray-600)">${sR.length}</td>
      <td style="font-weight:700;color:${avgCol}">${avg !== '—' ? `${avg}/10` : '—'}</td>
      <td style="font-size:.75rem;color:var(--gray-400)">${esc(s.createdAt)}</td>
      <td>
        <div class="tbl-actions">
          <button class="btn btn-xs" style="background:#e0e7ff;color:#1d4ed8" onclick="openEditUser('${s.id}')">${I.edit} Edit</button>
          <button class="btn btn-xs btn-outline-red" onclick="confirmDeleteUser('${s.id}','${esc(s.fullName).replace(/'/g,"\\'")}')"> ${I.trash} Delete</button>
        </div>
      </td>
    </tr>`;
  }).join('');

  return `
  <div class="admin-page-header">
    <div><div class="admin-page-title">Manage Students</div><div class="admin-page-sub">${students.length} registered students</div></div>
    <button class="btn btn-primary btn-sm" onclick="openAddUser()">${I.pluscircle} Add Student</button>
  </div>
  <div class="admin-panel" style="padding:16px;margin-bottom:24px">
    <div class="search-input-wrap">
      <span class="search-icon">${I.search}</span>
      <input class="search-input" placeholder="Search by name, student ID, or username…" value="${esc(_userSearch)}" oninput="_userSearch=this.value;refreshAdminContent()"/>
    </div>
  </div>
  <div class="admin-table-card">
    <div style="overflow-x:auto">
      <table class="admin-table">
        <thead><tr><th>Student</th><th>Student ID</th><th>Email</th><th>Exams Taken</th><th>Avg Score</th><th>Joined</th><th>Actions</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="7" style="text-align:center;padding:48px;color:var(--gray-400)"><div style="opacity:.3;margin-bottom:8px">${I.user20}</div><p>No students found.</p></td></tr>`}</tbody>
      </table>
    </div>
  </div>`;
}

function openAddUser() {
  _editingUser = null;
  _userForm = { fullName: '', username: '', email: '', password: '', studentId: '' };
  showUserModal();
}

function openEditUser(id) {
  const u = getUsers().find(u => u.id === id);
  if (!u) return;
  _editingUser = u;
  _userForm = { fullName: u.fullName, username: u.username, email: u.email, password: u.password, studentId: u.studentId || '' };
  showUserModal();
}

function showUserModal() {
  removeModal();
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay'; overlay.id = 'submit-modal';
  const fields = [
    { label: 'Full Name', key: 'fullName', type: 'text', placeholder: 'Nguyễn Văn A' },
    { label: 'Username', key: 'username', type: 'text', placeholder: 'studentXX' },
    { label: 'Email', key: 'email', type: 'email', placeholder: 'student@ptit.edu.vn' },
    { label: _editingUser ? 'Password (leave blank to keep)' : 'Password', key: 'password', type: 'password', placeholder: 'Min 6 characters' },
    { label: 'Student ID', key: 'studentId', type: 'text', placeholder: 'B21DCCN001' },
  ];
  overlay.innerHTML = `<div class="modal-card" style="max-width:28rem">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
      <h3 style="font-weight:700;color:var(--gray-800)">${_editingUser ? 'Edit Student' : 'Add Student'}</h3>
      <button onclick="removeModal()" style="background:none;border:none;cursor:pointer;color:var(--gray-400)">${I.x}</button>
    </div>
    <div id="user-form-errs"></div>
    ${fields.map(f => `
    <div class="field-group">
      <label class="field-label" style="font-size:.75rem">${f.label}</label>
      <input id="uf-${f.key}" type="${f.type}" class="field-input" placeholder="${f.placeholder}" value="${esc(_userForm[f.key] || '')}"/>
      <div class="field-error" id="ufe-${f.key}"></div>
    </div>`).join('')}
    <div style="display:flex;gap:12px;margin-top:8px">
      <button class="btn btn-secondary btn-w-full" onclick="removeModal()">Cancel</button>
      <button class="btn btn-primary btn-w-full" onclick="saveUserForm()">${I.save} ${_editingUser ? 'Update' : 'Add Student'}</button>
    </div>
  </div>`;
  document.body.appendChild(overlay);
}

function saveUserForm() {
  const get = id => document.getElementById(`uf-${id}`)?.value.trim() || '';
  const fullName = get('fullName'); const username = get('username');
  const email = get('email'); const password = get('password'); const studentId = get('studentId');
  let ok = true;
  if (!fullName) { setErr('ufe-fullName', 'Full name required.'); ok = false; } else clrErr('ufe-fullName');
  if (!username) { setErr('ufe-username', 'Username required.'); ok = false; } else clrErr('ufe-username');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr('ufe-email', 'Valid email required.'); ok = false; } else clrErr('ufe-email');
  if (!_editingUser && password.length < 6) { setErr('ufe-password', 'Password must be at least 6 characters.'); ok = false; } else clrErr('ufe-password');
  if (!ok) return;
  const users = getUsers();
  if (_editingUser) {
    const updated = users.map(u => u.id === _editingUser.id ? { ...u, fullName, username, email, password: password || u.password, studentId } : u);
    saveUsers(updated);
  } else {
    const newU = { id: `u_${Date.now()}`, username, email, password, role: 'student', fullName, studentId, createdAt: new Date().toISOString().split('T')[0] };
    saveUsers([...users, newU]);
  }
  removeModal();
  refreshAdminContent();
}

function confirmDeleteUser(id, name) {
  removeModal();
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay'; overlay.id = 'submit-modal';
  overlay.innerHTML = `<div class="modal-card">
    <div class="modal-head"><div class="modal-icon modal-icon-red">${I.warn20}</div><div class="modal-title">Delete Student?</div></div>
    <p style="font-size:.875rem;color:var(--gray-500);margin-bottom:24px">Delete "<strong>${esc(name)}</strong>"? This cannot be undone.</p>
    <div style="display:flex;gap:12px">
      <button class="btn btn-secondary btn-w-full" onclick="removeModal()">Cancel</button>
      <button class="btn btn-danger btn-w-full" onclick="doDeleteUser('${id}')">Delete</button>
    </div>
  </div>`;
  document.body.appendChild(overlay);
}

function doDeleteUser(id) {
  removeModal();
  saveUsers(getUsers().filter(u => u.id !== id));
  refreshAdminContent();
}

/* ===== ADMIN STUDENT RESULTS ===== */
let _srSearch = '', _srExamFilter = 'all', _expandedStudent = null, _expandedResult = null;

function adminStudentResults() {
  const users = getUsers(); const results = getResults(); const exams = getExams();
  const students = users.filter(u => u.role === 'student');
  const filtered = students.filter(s => {
    const q = _srSearch.toLowerCase();
    return !q || s.fullName.toLowerCase().includes(q) || (s.studentId||'').toLowerCase().includes(q) || s.username.toLowerCase().includes(q);
  });

  const studentCards = filtered.map(s => {
    const sR = results.filter(r => r.userId === s.id && (_srExamFilter === 'all' || r.examId === _srExamFilter));
    const avg = sR.length > 0 ? (sR.reduce((a, r) => a + r.score, 0) / sR.length).toFixed(1) : null;
    const isExp = _expandedStudent === s.id;
    const resultItems = isExp ? sR.map(r => {
      const ex = exams.find(e => e.id === r.examId);
      const isRExp = _expandedResult === r.id;
      const qDetails = isRExp && ex ? ex.questions.map((q, qi) => {
        const ua = r.answers[qi]; const correct = ua === q.correctAnswer;
        return `<div style="border-radius:8px;padding:10px;border:1px solid ${correct?'#bbf7d0':'#fecaca'};background:${correct?'rgba(240,253,244,.5)':'rgba(254,242,242,.5)'};margin-bottom:8px;font-size:.75rem">
          <div style="display:flex;align-items:flex-start;gap:8px">
            <span style="color:${correct?'#22c55e':'#ef4444'}">${correct?I.checkcircle:I.xcircle}</span>
            <div>
              <span style="color:var(--gray-700)">Q${qi+1}: ${esc(q.text)}</span>
              <div style="margin-top:4px;display:flex;gap:12px;flex-wrap:wrap">
                <span style="color:var(--gray-500)">Student answered: <strong style="color:${correct?'#16a34a':'#ef4444'}">${ua!==null?`${String.fromCharCode(65+ua)}. ${esc(q.options[ua])}`:'Not answered'}</strong></span>
                ${!correct?`<span style="color:var(--gray-500)">Correct: <strong style="color:#16a34a">${String.fromCharCode(65+q.correctAnswer)}. ${esc(q.options[q.correctAnswer])}</strong></span>`:''}
              </div>
              ${q.explanation?`<p style="color:#2563eb;margin-top:4px;font-style:italic">💡 ${esc(q.explanation)}</p>`:''}
            </div>
          </div>
        </div>`;
      }).join('') : '';
      return `<div style="border:1px solid var(--gray-100);border-radius:12px;overflow:hidden;margin-bottom:8px">
        <div style="display:flex;align-items:center;gap:12px;padding:12px;cursor:pointer;transition:background .15s" onclick="toggleResultExp('${r.id}')" onmouseenter="this.style.background='var(--gray-50)'" onmouseleave="this.style.background=''">
          <div style="width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;background:${r.score>=8?'#dcfce7':r.score>=5?'#fef3c7':'#fee2e2'};color:${r.score>=8?'#16a34a':r.score>=5?'#d97706':'#ef4444'}">${I.trophy16}</div>
          <div style="flex:1;min-width:0">
            <p style="font-size:.875rem;font-weight:500;color:var(--gray-800);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${ex?esc(ex.title):'Unknown Exam'}</p>
            <p style="font-size:.75rem;color:var(--gray-400)">${ex?ex.category:'?'} • ${fmtDate(r.completedAt)}</p>
          </div>
          <div style="display:flex;align-items:center;gap:16px;flex-shrink:0">
            <span style="font-size:.875rem;font-weight:700;color:${r.score>=8?'#16a34a':r.score>=5?'#d97706':'#ef4444'}">${r.score}/10</span>
            <span style="font-size:.75rem;color:var(--gray-600)">${r.correctAnswers}/${r.totalQuestions}</span>
            <span class="badge ${r.status==='completed'?'badge-completed':'badge-incomplete'}">${r.status==='completed'?'Completed':'Partial'}</span>
            ${isRExp?I.chevup12:I.chevdown12}
          </div>
        </div>
        ${isRExp?`<div style="border-top:1px solid var(--gray-100);padding:12px;background:rgba(249,250,251,.5)">
          <div style="display:flex;gap:16px;font-size:.75rem;color:var(--gray-500);margin-bottom:12px;flex-wrap:wrap">
            <span style="display:flex;align-items:center;gap:4px">${I.clock} Time: ${Math.floor(r.timeSpent/60)}m ${r.timeSpent%60}s</span>
            <span style="display:flex;align-items:center;gap:4px;color:#16a34a">${I.checkcircle} ${r.correctAnswers} correct</span>
            <span style="display:flex;align-items:center;gap:4px;color:#ef4444">${I.xcircle} ${r.totalQuestions-r.correctAnswers} wrong</span>
          </div>
          ${qDetails}
        </div>`:''}
      </div>`;
    }).join('') : '';

    return `<div class="student-acc-card">
      <div class="student-acc-header" onclick="toggleStudentExp('${s.id}')">
        <div class="student-acc-avatar" style="color:#fff">${I.user20}</div>
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span style="font-weight:600;color:var(--gray-800)">${esc(s.fullName)}</span>
            ${s.studentId?`<span style="font-size:.75rem;background:#eff6ff;color:#1d4ed8;padding:2px 8px;border-radius:9999px;font-weight:600">${s.studentId}</span>`:''}
          </div>
          <span style="color:var(--gray-400);font-size:.75rem">${esc(s.email)}</span>
        </div>
        <div style="display:flex;align-items:center;gap:24px;text-align:center;flex-shrink:0">
          <div><div style="font-weight:700;color:var(--gray-800);font-size:.875rem">${sR.length}</div><div style="color:var(--gray-400);font-size:.75rem">Exams</div></div>
          ${avg?`<div><div style="font-weight:700;font-size:.875rem;color:${parseFloat(avg)>=7?'#16a34a':parseFloat(avg)>=5?'#d97706':'#ef4444'}">${avg}/10</div><div style="color:var(--gray-400);font-size:.75rem">Avg Score</div></div>`:''}
          ${!sR.length?`<span style="color:var(--gray-300);font-size:.75rem">No attempts yet</span>`:''}
          <div>${isExp?I.chevup:I.chevdown}</div>
        </div>
      </div>
      ${isExp?`<div class="student-acc-body">
        ${!sR.length?`<p style="color:var(--gray-400);font-size:.875rem;text-align:center;padding:16px">No exam results found for this student.</p>`:`<div>${resultItems}</div>`}
      </div>`:''}
    </div>`;
  }).join('');

  return `
  <div class="admin-page-header">
    <div><div class="admin-page-title">Student Results</div><div class="admin-page-sub">View and analyze individual student performance</div></div>
  </div>
  <div class="admin-panel" style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:24px;padding:16px">
    <div class="search-input-wrap" style="flex:1;min-width:200px">
      <span class="search-icon">${I.search}</span>
      <input class="search-input" placeholder="Search by name, student ID, or username…" value="${esc(_srSearch)}" oninput="_srSearch=this.value;refreshAdminContent()"/>
    </div>
    <select class="filter-select" onchange="_srExamFilter=this.value;refreshAdminContent()">
      <option value="all" ${_srExamFilter==='all'?'selected':''}>All Exams</option>
      ${getExams().map(e => `<option value="${e.id}" ${_srExamFilter===e.id?'selected':''}>${esc(e.title)}</option>`).join('')}
    </select>
  </div>
  <div>${studentCards || `<div style="text-align:center;padding:64px;color:var(--gray-400)"><div style="opacity:.3;margin-bottom:12px">${I.user20}</div><p>No students found.</p></div>`}</div>`;
}

function toggleStudentExp(id) {
  _expandedStudent = _expandedStudent === id ? null : id;
  _expandedResult = null;
  refreshAdminContent();
}

function toggleResultExp(id) {
  _expandedResult = _expandedResult === id ? null : id;
  refreshAdminContent();
}

/* ===== ADMIN STATISTICS ===== */
let _statExam = 'all', _statRange = 'all';

function adminStats() {
  const exams = getExams(); const results = getResults(); const users = getUsers();
  const students = users.filter(u => u.role === 'student');

  const fR = results.filter(r => {
    const me = _statExam === 'all' || r.examId === _statExam;
    let md = true;
    if (_statRange !== 'all') { const days = parseInt(_statRange); const cut = new Date(); cut.setDate(cut.getDate() - days); md = new Date(r.completedAt) >= cut; }
    return me && md;
  });

  const total = fR.length;
  const comp = fR.filter(r => r.status === 'completed').length;
  const compRate = total > 0 ? Math.round((comp / total) * 100) : 0;
  const avg = total > 0 ? (fR.reduce((s, r) => s + r.score, 0) / total).toFixed(1) : '0.0';
  const highScorers = fR.filter(r => r.score >= 8).length;

  // Score distribution bar chart
  const maxD = Math.max(...SCORE_DISTRIBUTION.map(d => d.count), 1);
  const distBars = SCORE_DISTRIBUTION.map(d => `
  <div class="chart-bar-col">
    <div class="chart-bar-val">${d.count}</div>
    <div class="chart-bar" style="height:${(d.count/maxD)*120}px;background:#C8102E;opacity:${.5+.5*(d.count/maxD)}"></div>
    <div class="chart-bar-lbl">${d.range}</div>
  </div>`).join('');

  // Exam participation bars
  const epData = exams.map(ex => {
    const eR = fR.filter(r => r.examId === ex.id);
    return { name: ex.title.length > 24 ? ex.title.slice(0,24)+'…' : ex.title, participants: eR.length, avg: eR.length > 0 ? parseFloat((eR.reduce((s,r) => s+r.score,0)/eR.length).toFixed(1)) : 0 };
  }).filter(d => d.participants > 0);
  const maxEP = Math.max(...epData.map(d => d.participants), 1);
  const epBars = epData.map(d => `
  <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
    <div style="width:120px;font-size:.7rem;color:var(--gray-600);text-align:right;flex-shrink:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(d.name)}</div>
    <div style="flex:1;background:var(--gray-100);border-radius:3px;height:18px;overflow:hidden">
      <div style="height:100%;background:#00205B;border-radius:3px;width:${(d.participants/maxEP)*100}%"></div>
    </div>
    <div style="font-size:.7rem;font-weight:600;color:var(--gray-600);width:24px;text-align:right;flex-shrink:0">${d.participants}</div>
  </div>`).join('');

  // Monthly trend SVG line chart
  const maxP = Math.max(...MONTHLY_STATS.map(d => d.participants), 1);
  const pts = MONTHLY_STATS.map((d,i) => {
    const x = 24 + (i * (220 / Math.max(MONTHLY_STATS.length - 1, 1)));
    const y = 120 - (d.participants / maxP) * 100;
    return `${x},${y}`;
  }).join(' ');
  const dots = MONTHLY_STATS.map((d,i) => {
    const x = 24 + (i * (220 / Math.max(MONTHLY_STATS.length - 1, 1)));
    const y = 120 - (d.participants / maxP) * 100;
    return `<circle cx="${x}" cy="${y}" r="4" fill="#C8102E"><title>${d.month}: ${d.participants}</title></circle>`;
  }).join('');
  const labels = MONTHLY_STATS.map((d,i) => {
    const x = 24 + (i * (220 / Math.max(MONTHLY_STATS.length - 1, 1)));
    return `<text x="${x}" y="140" text-anchor="middle" font-size="10" fill="#9ca3af">${d.month}</text>`;
  }).join('');

  // Completion pie chart
  const incomplete = fR.filter(r => r.status === 'incomplete').length;
  const pieR = 80; const cx = 100; const cy = 100;
  let pie = '';
  if (total > 0) {
    const compA = (comp / total) * 2 * Math.PI;
    const x1 = cx + pieR * Math.sin(0); const y1 = cy - pieR * Math.cos(0);
    const x2 = cx + pieR * Math.sin(compA); const y2 = cy - pieR * Math.cos(compA);
    const lg = compA > Math.PI ? 1 : 0;
    pie = comp > 0 && incomplete > 0
      ? `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${pieR} ${pieR} 0 ${lg} 1 ${x2} ${y2} Z" fill="#22c55e"/>
         <path d="M ${cx} ${cy} L ${x2} ${y2} A ${pieR} ${pieR} 0 ${1-lg} 1 ${x1} ${y1} Z" fill="#ef4444"/>`
      : comp === total
        ? `<circle cx="${cx}" cy="${cy}" r="${pieR}" fill="#22c55e"/>`
        : `<circle cx="${cx}" cy="${cy}" r="${pieR}" fill="#ef4444"/>`;
  }

  const tblRows = fR.slice(0, 15).map(r => {
    const st = users.find(u => u.id === r.userId);
    const ex = exams.find(e => e.id === r.examId);
    return `<tr>
      <td style="font-size:.8125rem;font-weight:500;color:var(--gray-800)">${st?esc(st.fullName):'—'}</td>
      <td style="font-size:.75rem;color:var(--gray-400)">${st?.studentId||'—'}</td>
      <td style="font-size:.75rem;max-width:140px"><span style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${ex?esc(ex.title):'—'}</span></td>
      <td><span style="font-weight:700;color:${r.score>=8?'#16a34a':r.score>=5?'#d97706':'#ef4444'}">${r.score}/10</span></td>
      <td style="font-size:.75rem;color:var(--gray-600)">${r.correctAnswers}/${r.totalQuestions}</td>
      <td style="font-size:.75rem;color:var(--gray-600)">${Math.floor(r.timeSpent/60)}m ${r.timeSpent%60}s</td>
      <td><span class="badge ${r.status==='completed'?'badge-completed':'badge-incomplete'}">${r.status==='completed'?'Done':'Partial'}</span></td>
      <td style="font-size:.75rem;color:var(--gray-400)">${fmtDate(r.completedAt)}</td>
    </tr>`;
  }).join('');

  const statCards = [
    { label: 'Total Attempts', val: total, icon: 'trending', col: '#2563eb', bg: '#eff6ff' },
    { label: 'Completion Rate', val: `${compRate}%`, icon: 'checkcircle20', col: '#16a34a', bg: '#f0fdf4' },
    { label: 'Average Score', val: `${avg}/10`, icon: 'trophy20', col: '#d97706', bg: '#fffbeb' },
    { label: 'High Scorers (≥8)', val: highScorers, icon: 'users20', col: '#7c3aed', bg: '#f3e8ff' },
  ];

  return `
  <div class="admin-page-header">
    <div><div class="admin-page-title">Statistics & Analytics</div><div class="admin-page-sub">Comprehensive overview of exam performance</div></div>
    <div style="display:flex;gap:8px">
      <button class="btn btn-xs" style="border:1px solid #86efac;color:#16a34a;background:#f0fdf4" onclick="alert('Export Excel — In production, this would generate and download the report.')">${I.download} Export Excel</button>
      <button class="btn btn-xs" style="border:1px solid #fca5a5;color:#dc2626;background:#fef2f2" onclick="alert('Export PDF — In production, this would generate and download the report.')">${I.download} Export PDF</button>
    </div>
  </div>
  <div class="admin-panel" style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:24px;padding:16px;align-items:center">
    <span style="color:var(--gray-400)">${I.filter}</span>
    <select class="filter-select" onchange="_statExam=this.value;refreshAdminContent()">
      <option value="all" ${_statExam==='all'?'selected':''}>All Exams</option>
      ${exams.map(e => `<option value="${e.id}" ${_statExam===e.id?'selected':''}>${esc(e.title)}</option>`).join('')}
    </select>
    <select class="filter-select" onchange="_statRange=this.value;refreshAdminContent()">
      <option value="all" ${_statRange==='all'?'selected':''}>All Time</option>
      <option value="7" ${_statRange==='7'?'selected':''}>Last 7 days</option>
      <option value="30" ${_statRange==='30'?'selected':''}>Last 30 days</option>
      <option value="90" ${_statRange==='90'?'selected':''}>Last 90 days</option>
    </select>
  </div>
  <div class="admin-stats-grid" style="margin-bottom:24px">
    ${statCards.map(s => `<div class="admin-stat-card">
      <div class="admin-stat-icon" style="background:${s.bg};color:${s.col}">${I[s.icon]}</div>
      <div class="admin-stat-val" style="color:${s.col}">${s.val}</div>
      <div class="admin-stat-lbl">${s.label}</div>
    </div>`).join('')}
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:24px">
    <div class="admin-panel">
      <div class="admin-panel-title">Monthly Participation Trend</div>
      <svg width="100%" viewBox="0 0 260 150" style="overflow:visible">
        <polyline points="${pts}" fill="none" stroke="#C8102E" stroke-width="2.5" stroke-linejoin="round"/>
        ${dots}
        ${labels}
        <line x1="20" y1="20" x2="20" y2="125" stroke="#e5e7eb" stroke-width="1"/>
        <line x1="20" y1="125" x2="255" y2="125" stroke="#e5e7eb" stroke-width="1"/>
      </svg>
    </div>
    <div class="admin-panel">
      <div class="admin-panel-title">Completion Status</div>
      ${total > 0 ? `<div style="display:flex;align-items:center;gap:24px;justify-content:center">
        <svg width="200" height="200" viewBox="0 0 200 200">${pie}<circle cx="${cx}" cy="${cy}" r="45" fill="#fff"/><text x="${cx}" y="${cy+5}" text-anchor="middle" font-size="14" font-weight="700" fill="#374151">${total}</text><text x="${cx}" y="${cy+20}" text-anchor="middle" font-size="10" fill="#9ca3af">total</text></svg>
        <div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><div style="width:12px;height:12px;border-radius:3px;background:#22c55e"></div><span style="font-size:.875rem;color:var(--gray-600)">Completed (${comp})</span></div>
          <div style="display:flex;align-items:center;gap:8px"><div style="width:12px;height:12px;border-radius:3px;background:#ef4444"></div><span style="font-size:.875rem;color:var(--gray-600)">Auto-submitted (${incomplete})</span></div>
        </div>
      </div>` : `<div style="text-align:center;padding:40px;color:var(--gray-400)">No data for selected filters</div>`}
    </div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:24px">
    <div class="admin-panel">
      <div class="admin-panel-title">Score Distribution</div>
      <div style="display:flex;align-items:flex-end;gap:4px;height:140px;border-bottom:2px solid var(--gray-200);border-left:2px solid var(--gray-200);padding:8px 0 0 8px">${distBars}</div>
      <div style="text-align:center;font-size:.75rem;color:var(--gray-400);margin-top:4px">Score Range</div>
    </div>
    <div class="admin-panel">
      <div class="admin-panel-title">Exam Participation & Avg Score</div>
      ${epBars || `<div style="display:flex;align-items:center;justify-content:center;height:140px;color:var(--gray-400);font-size:.875rem">No data for selected filters</div>`}
    </div>
  </div>
  <div class="admin-panel">
    <div class="admin-panel-header">
      <div class="admin-panel-title" style="margin-bottom:0">Detailed Results Table</div>
      <span style="font-size:.75rem;color:var(--gray-400)">${fR.length} records</span>
    </div>
    <div style="overflow-x:auto;margin-top:16px">
      <table class="admin-table">
        <thead><tr>${['Student','Student ID','Exam','Score','Correct','Time','Status','Date'].map(h => `<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${tblRows || `<tr><td colspan="8" style="text-align:center;padding:24px;color:var(--gray-400)">No results for selected filters.</td></tr>`}</tbody>
      </table>
      ${fR.length > 15 ? `<p style="text-align:center;color:var(--gray-400);font-size:.75rem;padding:12px">Showing 15 of ${fR.length} results. Export for full data.</p>` : ''}
    </div>
  </div>`;
}

/* =====================================================================
   UTILS
   ===================================================================== */
function togglePw(inputId, btnId) {
  const inp = document.getElementById(inputId);
  const btn = document.getElementById(btnId);
  if (!inp || !btn) return;
  if (inp.type === 'password') { inp.type = 'text'; btn.innerHTML = I.eyeoff; }
  else { inp.type = 'password'; btn.innerHTML = I.eye; }
}
function setErr(id, msg) { const el = document.getElementById(id); if (el) el.textContent = msg; }
function clrErr(id) { const el = document.getElementById(id); if (el) el.textContent = ''; }
function onLogout() { cleanupTimer(); doLogout(); navigate('/login'); }
function toggleAdminMobileMenu() {
  const nav = document.getElementById('admin-mobile-nav');
  if (nav) nav.style.display = nav.style.display === 'none' ? 'block' : 'none';
}

/* =====================================================================
   ROUTER
   ===================================================================== */
function route() {
  const path = getRoute();
  const user = getUser();

  // Admin routes
  if (path === '/admin/login' || path.startsWith('/admin')) {
    if (path === '/admin/login') {
      if (user?.role === 'admin') { navigate('/admin/dashboard'); return; }
      renderAdminLogin(); return;
    }
    if (!user || user.role !== 'admin') { navigate('/admin/login'); return; }
    if (path.startsWith('/admin/exams/') && path.endsWith('/edit')) {
      const id = path.replace('/admin/exams/', '').replace('/edit', '');
      renderAdminExamForm(id); return;
    }
    if (path === '/admin/exams/create') { renderAdminExamForm(null); return; }
    const section = path.replace('/admin/', '') || 'dashboard';
    renderAdmin(section); return;
  }

  // Redirect logged-in users away from auth pages
  if (user && (path === '/login' || path === '/register')) {
    navigate(user.role === 'admin' ? '/admin/dashboard' : '/dashboard'); return;
  }
  // Redirect unauthenticated users to login
  if (!user && path !== '/login' && path !== '/register') { navigate('/login'); return; }

  if (path === '/login') { renderLogin(); return; }
  if (path === '/register') { renderRegister(); return; }
  if (path === '/dashboard') { renderDashboard(); return; }

  if (path.startsWith('/exam/')) {
    const examId = path.replace('/exam/', '');
    const exam = getExamById(examId);
    if (!exam) { navigate('/dashboard'); return; }
    const existing = getResultForExam(examId, user.id);
    if (existing) { navigate(`/results/${examId}`); return; }
    if (!ES.started || ES.examId !== examId) {
      cleanupTimer();
      ES.started = false;
      renderExamStart(exam);
    }
    return;
  }

  if (path.startsWith('/results/')) {
    const examId = path.replace('/results/', '');
    renderResults(examId); return;
  }

  navigate('/dashboard');
}

/* =====================================================================
   INIT
   ===================================================================== */
initStorage();
window.addEventListener('hashchange', () => {
  const newPath = getRoute();
  if (!newPath.startsWith('/exam/')) {
    cleanupTimer();
    if (!ES.submitted) ES.started = false;
  }
  route();
});
route();
