// Application Data
const appData = {
  sampleStudents: [
    {
      id: 1,
      name: "Alice Johnson",
      rollNumber: "CS001",
      class: "10-A",
      riskLevel: "high",
      riskScore: 0.85,
      attendancePercentage: 65,
      gpa: 2.3,
      parentPhone: "+1-555-0101",
      email: "alice.johnson@school.edu"
    },
    {
      id: 2,
      name: "Bob Smith",
      rollNumber: "CS002", 
      class: "10-A",
      riskLevel: "medium",
      riskScore: 0.45,
      attendancePercentage: 78,
      gpa: 3.1,
      parentPhone: "+1-555-0102",
      email: "bob.smith@school.edu"
    },
    {
      id: 3,
      name: "Carol Brown",
      rollNumber: "CS003",
      class: "10-A", 
      riskLevel: "low",
      riskScore: 0.15,
      attendancePercentage: 92,
      gpa: 3.8,
      parentPhone: "+1-555-0103",
      email: "carol.brown@school.edu"
    },
    {
      id: 4,
      name: "David Wilson",
      rollNumber: "CS004",
      class: "10-B",
      riskLevel: "high",
      riskScore: 0.78,
      attendancePercentage: 58,
      gpa: 2.1,
      parentPhone: "+1-555-0104", 
      email: "david.wilson@school.edu"
    },
    {
      id: 5,
      name: "Emma Davis",
      rollNumber: "CS005",
      class: "10-B",
      riskLevel: "medium",
      riskScore: 0.52,
      attendancePercentage: 82,
      gpa: 2.9,
      parentPhone: "+1-555-0105",
      email: "emma.davis@school.edu"
    }
  ],
  riskSummary: {
    total: 150,
    highRisk: 25,
    mediumRisk: 45,
    lowRisk: 80,
    highRiskPercentage: 16.7,
    mediumRiskPercentage: 30,
    lowRiskPercentage: 53.3
  },
  attendanceTrends: [
    {date: "2024-09-01", present: 140, absent: 10},
    {date: "2024-09-02", present: 138, absent: 12},
    {date: "2024-09-03", present: 145, absent: 5},
    {date: "2024-09-04", present: 142, absent: 8},
    {date: "2024-09-05", present: 139, absent: 11}
  ],
  performanceTrends: [
    {subject: "Mathematics", avgPercentage: 75.5},
    {subject: "Science", avgPercentage: 82.3},
    {subject: "English", avgPercentage: 78.9},
    {subject: "History", avgPercentage: 71.2},
    {subject: "Computer Science", avgPercentage: 85.7}
  ],
  chatMessages: [
    {
      id: 1,
      type: "bot",
      message: "Hello! I'm your AI counselor. How are you feeling today?",
      timestamp: "2024-09-17T10:00:00Z"
    },
    {
      id: 2, 
      type: "user",
      message: "I've been struggling with my math homework lately.",
      timestamp: "2024-09-17T10:01:00Z"
    },
    {
      id: 3,
      type: "bot", 
      message: "I understand that math can be challenging. What specific topics are giving you the most trouble?",
      timestamp: "2024-09-17T10:01:30Z"
    }
  ],
  userRoles: {
    admin: {
      username: "admin",
      password: "admin123",
      name: "Admin User",
      email: "admin@school.edu"
    },
    teacher: {
      username: "teacher", 
      password: "teacher123",
      name: "John Teacher",
      email: "teacher@school.edu"
    },
    student: {
      username: "student",
      password: "student123", 
      name: "Alice Johnson",
      email: "student@school.edu"
    }
  }
};

// Application State
let currentUser = null;
let currentPage = 'dashboard';
let charts = {};

// DOM Elements
const loginPage = document.getElementById('loginPage');
const mainApp = document.getElementById('mainApp');
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');
const logoutBtn = document.getElementById('logoutBtn');
const userWelcome = document.getElementById('userWelcome');
const pageTitle = document.getElementById('pageTitle');

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  setupEventListeners();
  showLoginPage();
}

function setupEventListeners() {
  // Login form
  loginForm.addEventListener('submit', handleLogin);
  
  // Logout button
  logoutBtn.addEventListener('click', handleLogout);
  
  // Sidebar toggle
  sidebarToggle.addEventListener('click', toggleSidebar);
  
  // Navigation links
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('nav-link') || e.target.parentElement.classList.contains('nav-link')) {
      e.preventDefault();
      const link = e.target.classList.contains('nav-link') ? e.target : e.target.parentElement;
      const page = link.getAttribute('data-page');
      if (page) {
        navigateToPage(page);
      }
    }
  });
  
  // Students search and filter
  const studentSearch = document.getElementById('studentSearch');
  const riskFilter = document.getElementById('riskFilter');
  if (studentSearch) {
    studentSearch.addEventListener('input', filterStudents);
  }
  if (riskFilter) {
    riskFilter.addEventListener('change', filterStudents);
  }
  
  // Chat functionality
  const sendMessageBtn = document.getElementById('sendMessageBtn');
  const chatInput = document.getElementById('chatInput');
  if (sendMessageBtn) {
    sendMessageBtn.addEventListener('click', sendChatMessage);
  }
  if (chatInput) {
    chatInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        sendChatMessage();
      }
    });
  }
  
  // File upload
  const uploadArea = document.getElementById('uploadArea');
  const fileInput = document.getElementById('fileInput');
  if (uploadArea) {
    uploadArea.addEventListener('click', () => fileInput.click());
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('drop', handleFileDrop);
  }
  if (fileInput) {
    fileInput.addEventListener('change', handleFileSelect);
  }
}

// Authentication Functions
function handleLogin(e) {
  e.preventDefault();
  
  const role = document.getElementById('userRole').value;
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  
  const user = appData.userRoles[role];
  
  if (user && user.username === username && user.password === password) {
    currentUser = { ...user, role };
    showMainApp();
    hideLoginError();
  } else {
    showLoginError('Invalid credentials. Please try again.');
  }
}

function handleLogout() {
  currentUser = null;
  showLoginPage();
  resetForms();
}

function showLoginError(message) {
  loginError.textContent = message;
  loginError.classList.remove('hidden');
}

function hideLoginError() {
  loginError.classList.add('hidden');
}

function resetForms() {
  loginForm.reset();
  hideLoginError();
}

// Page Navigation
function showLoginPage() {
  loginPage.classList.add('active');
  mainApp.classList.add('hidden');
  document.body.className = '';
}

function showMainApp() {
  loginPage.classList.remove('active');
  mainApp.classList.remove('hidden');
  document.body.className = `role-${currentUser.role}`;
  
  updateUserInterface();
  navigateToPage('dashboard');
}

function updateUserInterface() {
  userWelcome.textContent = `Welcome, ${currentUser.name}`;
  
  // Update page title based on role
  const titles = {
    admin: 'Admin Dashboard',
    teacher: 'Teacher Dashboard', 
    student: 'Student Dashboard'
  };
  pageTitle.textContent = titles[currentUser.role] || 'Dashboard';
}

function navigateToPage(page) {
  // Hide all pages
  document.querySelectorAll('.content-page').forEach(p => {
    p.classList.remove('active');
  });
  
  // Show selected page
  const targetPage = document.getElementById(`${page}Page`);
  if (targetPage) {
    targetPage.classList.add('active');
    currentPage = page;
    
    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-page') === page) {
        link.classList.add('active');
      }
    });
    
    // Update page title
    const pageTitles = {
      dashboard: 'Dashboard',
      students: currentUser.role === 'admin' ? 'Student Management' : 'My Students',
      analytics: 'Analytics & Reports',
      chat: 'AI Counselor',
      upload: 'Data Upload'
    };
    
    pageTitle.textContent = pageTitles[page] || 'Dashboard';
    
    // Load page-specific content
    loadPageContent(page);
  }
}

function loadPageContent(page) {
  switch(page) {
    case 'dashboard':
      loadDashboard();
      break;
    case 'students':
      loadStudents();
      break;
    case 'analytics':
      loadAnalytics();
      break;
    case 'chat':
      loadChat();
      break;
    case 'upload':
      loadUpload();
      break;
  }
}

// Dashboard Functions
function loadDashboard() {
  updateDashboardStats();
  createRiskChart();
  createPerformanceChart();
}

function updateDashboardStats() {
  const { riskSummary } = appData;
  
  document.getElementById('totalStudents').textContent = riskSummary.total;
  document.getElementById('highRiskCount').textContent = riskSummary.highRisk;
  document.getElementById('mediumRiskCount').textContent = riskSummary.mediumRisk;
  document.getElementById('lowRiskCount').textContent = riskSummary.lowRisk;
}

function createRiskChart() {
  const ctx = document.getElementById('riskChart');
  if (!ctx) return;
  
  if (charts.riskChart) {
    charts.riskChart.destroy();
  }
  
  const { riskSummary } = appData;
  
  charts.riskChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['High Risk', 'Medium Risk', 'Low Risk'],
      datasets: [{
        data: [riskSummary.highRisk, riskSummary.mediumRisk, riskSummary.lowRisk],
        backgroundColor: ['#FF5459', '#E68161', '#32A08D'],
        borderWidth: 2,
        borderColor: '#fff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            usePointStyle: true
          }
        }
      }
    }
  });
}

function createPerformanceChart() {
  const ctx = document.getElementById('performanceChart');
  if (!ctx) return;
  
  if (charts.performanceChart) {
    charts.performanceChart.destroy();
  }
  
  const { performanceTrends } = appData;
  
  charts.performanceChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: performanceTrends.map(item => item.subject),
      datasets: [{
        label: 'Average Performance (%)',
        data: performanceTrends.map(item => item.avgPercentage),
        backgroundColor: '#1FB8CD',
        borderColor: '#32A08D',
        borderWidth: 1,
        borderRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          ticks: {
            callback: function(value) {
              return value + '%';
            }
          }
        }
      },
      plugins: {
        legend: {
          display: false
        }
      }
    }
  });
}

// Students Page Functions
function loadStudents() {
  renderStudentsTable();
}

function renderStudentsTable() {
  const tbody = document.getElementById('studentsTableBody');
  if (!tbody) return;
  
  const { sampleStudents } = appData;
  
  tbody.innerHTML = sampleStudents.map(student => `
    <tr>
      <td>${student.name}</td>
      <td>${student.rollNumber}</td>
      <td>${student.class}</td>
      <td><span class="risk-badge ${student.riskLevel}">${student.riskLevel.toUpperCase()}</span></td>
      <td>${(student.riskScore * 100).toFixed(1)}%</td>
      <td>${student.attendancePercentage}%</td>
      <td>${student.gpa.toFixed(1)}</td>
      <td>
        <button class="btn btn--sm btn--outline" onclick="viewStudent(${student.id})">View</button>
      </td>
    </tr>
  `).join('');
}

function filterStudents() {
  const searchTerm = document.getElementById('studentSearch').value.toLowerCase();
  const riskFilter = document.getElementById('riskFilter').value;
  
  let filteredStudents = appData.sampleStudents;
  
  if (searchTerm) {
    filteredStudents = filteredStudents.filter(student => 
      student.name.toLowerCase().includes(searchTerm) ||
      student.rollNumber.toLowerCase().includes(searchTerm) ||
      student.class.toLowerCase().includes(searchTerm)
    );
  }
  
  if (riskFilter) {
    filteredStudents = filteredStudents.filter(student => 
      student.riskLevel === riskFilter
    );
  }
  
  const tbody = document.getElementById('studentsTableBody');
  if (tbody) {
    tbody.innerHTML = filteredStudents.map(student => `
      <tr>
        <td>${student.name}</td>
        <td>${student.rollNumber}</td>
        <td>${student.class}</td>
        <td><span class="risk-badge ${student.riskLevel}">${student.riskLevel.toUpperCase()}</span></td>
        <td>${(student.riskScore * 100).toFixed(1)}%</td>
        <td>${student.attendancePercentage}%</td>
        <td>${student.gpa.toFixed(1)}</td>
        <td>
          <button class="btn btn--sm btn--outline" onclick="viewStudent(${student.id})">View</button>
        </td>
      </tr>
    `).join('');
  }
}

function viewStudent(id) {
  const student = appData.sampleStudents.find(s => s.id === id);
  if (student) {
    alert(`Student Details:\n\nName: ${student.name}\nRoll Number: ${student.rollNumber}\nClass: ${student.class}\nRisk Level: ${student.riskLevel.toUpperCase()}\nRisk Score: ${(student.riskScore * 100).toFixed(1)}%\nAttendance: ${student.attendancePercentage}%\nGPA: ${student.gpa}\nEmail: ${student.email}\nParent Phone: ${student.parentPhone}`);
  }
}

// Analytics Page Functions
function loadAnalytics() {
  createAttendanceChart();
}

function createAttendanceChart() {
  const ctx = document.getElementById('attendanceChart');
  if (!ctx) return;
  
  if (charts.attendanceChart) {
    charts.attendanceChart.destroy();
  }
  
  const { attendanceTrends } = appData;
  
  charts.attendanceChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: attendanceTrends.map(item => new Date(item.date).toLocaleDateString()),
      datasets: [
        {
          label: 'Present',
          data: attendanceTrends.map(item => item.present),
          borderColor: '#32A08D',
          backgroundColor: 'rgba(50, 160, 141, 0.1)',
          fill: true,
          tension: 0.4
        },
        {
          label: 'Absent',
          data: attendanceTrends.map(item => item.absent),
          borderColor: '#FF5459',
          backgroundColor: 'rgba(255, 84, 89, 0.1)',
          fill: true,
          tension: 0.4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top'
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

// Chat Functions
function loadChat() {
  renderChatMessages();
}

function renderChatMessages() {
  const chatMessages = document.getElementById('chatMessages');
  if (!chatMessages) return;
  
  chatMessages.innerHTML = appData.chatMessages.map(msg => `
    <div class="chat-message ${msg.type}">
      <div class="message-avatar ${msg.type}">
        <span class="material-icons">${msg.type === 'bot' ? 'smart_toy' : 'person'}</span>
      </div>
      <div class="message-content">${msg.message}</div>
    </div>
  `).join('');
  
  // Scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendChatMessage() {
  const chatInput = document.getElementById('chatInput');
  const message = chatInput.value.trim();
  
  if (!message) return;
  
  // Add user message
  appData.chatMessages.push({
    id: appData.chatMessages.length + 1,
    type: 'user',
    message: message,
    timestamp: new Date().toISOString()
  });
  
  // Clear input
  chatInput.value = '';
  
  // Simulate bot response
  setTimeout(() => {
    const botResponse = generateBotResponse(message);
    appData.chatMessages.push({
      id: appData.chatMessages.length + 1,
      type: 'bot',
      message: botResponse,
      timestamp: new Date().toISOString()
    });
    renderChatMessages();
  }, 1000);
  
  renderChatMessages();
}

function generateBotResponse(userMessage) {
  const responses = [
    "I understand how you're feeling. Can you tell me more about what's bothering you?",
    "That's a common challenge many students face. Have you tried breaking down the problem into smaller parts?",
    "It sounds like you're dealing with a lot. Remember that it's okay to ask for help when you need it.",
    "Have you considered talking to your teacher about this? They might have some helpful suggestions.",
    "What strategies have you tried so far? Sometimes we can build on what's already working.",
    "That's a great question. Let me help you think through some possible solutions.",
    "Your feelings are valid, and it's important to acknowledge them. What would help you feel more confident?",
    "Remember that learning is a process, and everyone goes at their own pace. You're doing better than you think."
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
}

// Upload Functions
function loadUpload() {
  // Reset upload UI
  const uploadProgress = document.getElementById('uploadProgress');
  const uploadResults = document.getElementById('uploadResults');
  
  if (uploadProgress) uploadProgress.classList.add('hidden');
  if (uploadResults) uploadResults.classList.add('hidden');
}

function handleDragOver(e) {
  e.preventDefault();
  e.currentTarget.style.borderColor = 'var(--color-primary)';
}

function handleFileDrop(e) {
  e.preventDefault();
  e.currentTarget.style.borderColor = 'var(--color-border)';
  
  const files = e.dataTransfer.files;
  processFiles(files);
}

function handleFileSelect(e) {
  const files = e.target.files;
  processFiles(files);
}

function processFiles(files) {
  if (files.length === 0) return;
  
  const uploadProgress = document.getElementById('uploadProgress');
  const uploadResults = document.getElementById('uploadResults');
  const progressFill = document.getElementById('progressFill');
  const progressText = document.getElementById('progressText');
  const processedCount = document.getElementById('processedCount');
  
  // Show progress
  uploadProgress.classList.remove('hidden');
  uploadResults.classList.add('hidden');
  
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 20;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      
      // Show results
      setTimeout(() => {
        uploadProgress.classList.add('hidden');
        uploadResults.classList.remove('hidden');
        processedCount.textContent = Math.floor(Math.random() * 50) + 10;
      }, 500);
    }
    
    progressFill.style.width = progress + '%';
    progressText.textContent = `Processing... ${Math.floor(progress)}%`;
  }, 200);
}

// UI Helper Functions
function toggleSidebar() {
  sidebar.classList.toggle('open');
}

function showLoading() {
  document.getElementById('loadingOverlay').classList.remove('hidden');
}

function hideLoading() {
  document.getElementById('loadingOverlay').classList.add('hidden');
}

// Responsive handling
function handleResize() {
  if (window.innerWidth > 768) {
    sidebar.classList.remove('open');
  }
  
  // Resize charts
  Object.values(charts).forEach(chart => {
    if (chart && typeof chart.resize === 'function') {
      chart.resize();
    }
  });
}

window.addEventListener('resize', handleResize);

// Close sidebar when clicking outside on mobile
document.addEventListener('click', function(e) {
  if (window.innerWidth <= 768 && 
      !sidebar.contains(e.target) && 
      !sidebarToggle.contains(e.target) && 
      sidebar.classList.contains('open')) {
    sidebar.classList.remove('open');
  }
});

// Cleanup charts on page unload
window.addEventListener('beforeunload', function() {
  Object.values(charts).forEach(chart => {
    if (chart && typeof chart.destroy === 'function') {
      chart.destroy();
    }
  });
});