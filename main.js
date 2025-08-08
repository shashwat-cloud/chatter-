 class ChatApp {
            constructor() {
                this.users = [
                    { id: 1, username: 'shashwat', name: 'Shashwat', isAdmin: true },
                    { id: 2, username: 'bob', name: 'Bob', isAdmin: false },
                    { id: 3, username: 'charlie', name: 'Charlie', isAdmin: false },
                    { id: 4, username: 'dave', name: 'Dave', isAdmin: false },
                    { id: 5, username: 'eve', name: 'Eve', isAdmin: false },
                    { id: 6, username: 'frank', name: 'Frank', isAdmin: false },
                    { id: 7, username: 'grace', name: 'Grace', isAdmin: false },
                    { id: 8, username: 'henry', name: 'Henry', isAdmin: false },
                    { id: 9, username: 'ivy', name: 'Ivy', isAdmin: false },
                    { id: 10, username: 'jack', name: 'Jack', isAdmin: false }
                ];
                
                this.avatarUrls = {
                    'shashwat': 'https://i.pravatar.cc/150?img=1',
                    'bob': 'https://i.pravatar.cc/150?img=2',
                    'charlie': 'https://i.pravatar.cc/150?img=3',
                    'dave': 'https://i.pravatar.cc/150?img=4',
                    'eve': 'https://i.pravatar.cc/150?img=5',
                    'frank': 'https://i.pravatar.cc/150?img=6',
                    'grace': 'https://i.pravatar.cc/150?img=7',
                    'henry': 'https://i.pravatar.cc/150?img=8',
                    'ivy': 'https://i.pravatar.cc/150?img=9',
                    'jack': 'https://i.pravatar.cc/150?img=10'
                };
            
                
                this.currentUser = null;
                this.isTyping = false;
                this.lastTypingTime = 0;
                this.typingTimeout = null;
                this.messages = this.loadMessages();
                
                this.initElements();
                this.setupEventListeners();
                this.checkAuthState();
            }
            
            initElements() {
                this.homePage = document.getElementById('home-page');
                this.chatPage = document.getElementById('chat-page');
                this.loginForm = document.getElementById('login-form');
                this.usernameInput = document.getElementById('username');
                this.passwordInput = document.getElementById('password');
                this.logoutBtn = document.getElementById('logout-btn');
                this.messagesContainer = document.getElementById('messages');
                this.messageInput = document.getElementById('message-input');
                this.sendBtn = document.getElementById('send-btn');
                this.userAvatar = document.getElementById('user-avatar');
                this.usernameDisplay = document.getElementById('username-display');
                this.typingIndicator = document.getElementById('typing-indicator');
                this.membersPanel = document.querySelector('.members-panel');
                this.membersToggle = document.getElementById('members-toggle');
                this.membersList = document.getElementById('members-list');
                this.themeToggle = document.getElementById('theme-toggle');
            }
            
            setupEventListeners() {
                this.loginForm.addEventListener('submit', (e) => this.handleLogin(e));
                this.logoutBtn.addEventListener('click', () => this.handleLogout());
                this.sendBtn.addEventListener('click', () => this.sendMessage());
                this.messageInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') this.sendMessage();
                });
                this.messageInput.addEventListener('input', () => this.updateTyping());
                this.membersToggle.addEventListener('click', () => this.toggleMembersPanel());
                this.themeToggle.addEventListener('click', () => this.toggleTheme());
            }
            
            checkAuthState() {
                const lastUser = localStorage.getItem('lastUser');
                if (lastUser) {
                    const user = this.users.find(u => u.username === lastUser);
                    if (user) {
                        this.currentUser = user;
                        this.showChatPage();
                    } else {
                        this.showHomePage();
                    }
                } else {
                    this.showHomePage();
                }
            }
            
            showHomePage() {
                this.homePage.style.display = 'block';
                this.chatPage.style.display = 'none';
            }
            
            showChatPage() {
                this.homePage.style.display = 'none';
                this.chatPage.style.display = 'flex';
                this.updateUserDisplay();
                this.renderMessages();
                this.renderMembersList();
            }
            
            handleLogin(e) {
                e.preventDefault();
                const username = this.usernameInput.value.trim();
                const password = this.passwordInput.value.trim();
                
                if (!username || !password) {
                    alert('Please enter both username and password');
                    return;
                }
                
                const user = this.users.find(u => u.username === username);
                
                if (user) {
                    // In a real app, you would verify the password here
                    this.currentUser = user;
                    localStorage.setItem('lastUser', user.username);
                    this.showChatPage();
                } else {
                    alert('Username not recognized');
                }
            }
            
            handleLogout() {
                this.currentUser = null;
                localStorage.removeItem('lastUser');
                this.showHomePage();
                this.loginForm.reset();
            }
            
            updateUserDisplay() {
                if (this.currentUser) {
                    const userKey = this.currentUser.username.toLowerCase();
                    const avatarUrl = this.avatarUrls[userKey] || 
                                     `https://i.pravatar.cc/150?u=${encodeURIComponent(this.currentUser.username)}`;
                    
                    this.userAvatar.src = avatarUrl;
                    this.userAvatar.alt = `${this.currentUser.name}'s profile`;
                    this.usernameDisplay.textContent = this.currentUser.name;
                }
            }
            
            renderMembersList() {
                this.membersList.innerHTML = '';
                this.users.forEach(user => {
                    const memberItem = document.createElement('div');
                    memberItem.className = 'member-item';
                    
                    const avatarUrl = this.avatarUrls[user.username.toLowerCase()] || 
                                     `https://i.pravatar.cc/150?u=${encodeURIComponent(user.username)}`;
                    
                    memberItem.innerHTML = `
                        <img src="${avatarUrl}" alt="${user.name}" class="member-avatar">
                        <span>${user.name}</span>
                        ${user.isAdmin ? '<span class="admin-badge">Admin</span>' : ''}
                    `;
                    
                    this.membersList.appendChild(memberItem);
                });
            }
            
            toggleMembersPanel() {
                this.membersPanel.classList.toggle('show');
            }
            
            toggleTheme() {
                document.body.classList.toggle('dark-mode');
                const isDarkMode = document.body.classList.contains('dark-mode');
                this.themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
                localStorage.setItem('darkMode', isDarkMode);
            }
            
            updateTyping() {
                if (!this.isTyping) {
                    this.isTyping = true;
                    this.showTypingIndicator();
                }
                
                this.lastTypingTime = Date.now();
                
                if (this.typingTimeout) {
                    clearTimeout(this.typingTimeout);
                }
                
                this.typingTimeout = setTimeout(() => {
                    const typingTime = Date.now() - this.lastTypingTime;
                    if (typingTime >= 2000) {
                        this.isTyping = false;
                        this.hideTypingIndicator();
                    }
                }, 2000);
            }
            
            showTypingIndicator() {
                this.typingIndicator.innerHTML = `
                    <div class="typing-animation">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                `;
            }
            
            hideTypingIndicator() {
                this.typingIndicator.textContent = '';
            }
            
            sendMessage() {
                const text = this.messageInput.value.trim();
                if (!text || !this.currentUser) return;
                
                const newMessage = {
                    id: Date.now(),
                    sender: this.currentUser.name,
                    senderUsername: this.currentUser.username,
                    text: text,
                    time: this.getCurrentTime(),
                    type: 'out'
                };
                
                this.messages.push(newMessage);
                this.saveMessages();
                this.renderMessages();
                this.messageInput.value = '';
                this.hideTypingIndicator();
                
                this.simulateResponse();
            }
            
            simulateResponse() {
                setTimeout(() => {
                    const randomUser = this.users[Math.floor(Math.random() * this.users.length)];
                    if (randomUser.username !== this.currentUser.username) {
                        const responseMessage = {
                            id: Date.now(),
                            sender: randomUser.name,
                            senderUsername: randomUser.username,
                            text: this.responses[Math.floor(Math.random() * this.responses.length)],
                            time: this.getCurrentTime(),
                            type: 'in'
                        };
                        
                        this.messages.push(responseMessage);
                        this.saveMessages();
                        this.renderMessages();
                    }
                }, 1000 + Math.random() * 3000);
            }
            
            renderMessages() {
                this.messagesContainer.innerHTML = '';
                
                this.messages.forEach(message => {
                    const messageDiv = document.createElement('div');
                    messageDiv.className = `message message-${message.type} animate-message`;
                    
                    const senderUser = this.users.find(u => u.username === message.senderUsername);
                    const isAdmin = senderUser ? senderUser.isAdmin : false;
                    
                    messageDiv.innerHTML = `
                        <div class="message-sender">
                            ${message.sender}
                            ${isAdmin ? ' 👑' : ''}
                            ${message.type === 'out' ? ' (You)' : ''}
                        </div>
                        <div class="message-text">${message.text}</div>
                        <div class="message-time">${message.time}</div>
                    `;
                    
                    this.messagesContainer.appendChild(messageDiv);
                });
                
                this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
            }
            
            loadMessages() {
                const savedMessages = localStorage.getItem('chatMessages');
                return savedMessages ? JSON.parse(savedMessages) : [
                    { 
                        id: 1, 
                        sender: 'System', 
                        senderUsername: 'system',
                        text: 'Welcome to Sidharth Tuition Classes chat!', 
                        time: this.getCurrentTime(), 
                        type: 'in' 
                    }
                ];
            }
            
            saveMessages() {
                localStorage.setItem('chatMessages', JSON.stringify(this.messages));
            }
            
            getCurrentTime() {
                const now = new Date();
                let hours = now.getHours();
                const minutes = now.getMinutes().toString().padStart(2, '0');
                const ampm = hours >= 12 ? 'PM' : 'AM';
                hours = hours % 12;
                hours = hours ? hours : 12;
                return `${hours}:${minutes} ${ampm}`;
            }
        }
        
        // Initialize the app
        document.addEventListener('DOMContentLoaded', () => {
            const app = new ChatApp();
            
            // Check for saved theme preference
            if (localStorage.getItem('darkMode') === 'true') {
                document.body.classList.add('dark-mode');
                document.getElementById('theme-toggle').textContent = '☀️';
            }
        });document.addEventListener('DOMContentLoaded', () => {
    // Title typing once
    const title = "Sidharth Tuition Classes";
    const titleElement = document.getElementById("auto-typer-title");
    let tIndex = 0;

    function typeTitle() {
        if (tIndex < title.length) {
            titleElement.textContent += title.charAt(tIndex);
            tIndex++;
            setTimeout(typeTitle, 100);
        }
    }

    typeTitle();

    // Subtitle typing loop
    const subtitles = [
        "Quality Education for Bright Future",
        "Classes from 1st to 12th",
        "Experienced & Passionate Faculty",
        "Focused Exam Preparation",
        "Join Today, Learn Tomorrow!"
    ];

    const subtitleElement = document.getElementById("auto-typer-subtitle");
    let sIndex = 0;
    let charIndex = 0;
    let typing = true;

    function typeSubtitle() {
        if (typing) {
            if (charIndex < subtitles[sIndex].length) {
                subtitleElement.textContent += subtitles[sIndex].charAt(charIndex);
                charIndex++;
                setTimeout(typeSubtitle, 70);
            } else {
                typing = false;
                setTimeout(typeSubtitle, 1500); // pause before deleting
            }
        } else {
            if (charIndex > 0) {
                subtitleElement.textContent = subtitleElement.textContent.slice(0, -1);
                charIndex--;
                setTimeout(typeSubtitle, 30);
            } else {
                typing = true;
                sIndex = (sIndex + 1) % subtitles.length;
                setTimeout(typeSubtitle, 300); // pause before typing next
            }
        }
    }

    setTimeout(typeSubtitle, 2500); // start subtitle after title is typed
});
