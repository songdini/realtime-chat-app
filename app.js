// Emoji List by Group
const emojiGroups = {
    smileys: ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳', '😏', '😒', '😞', '😔', '😟', '😕', '🙁', '☹️', '😣', '😖', '😫', '😩', '🥺', '😢', '😭', '😤', '😠', '😡', '🤬', '🤯', '😳', '🥵', '🥶', '😱', '😨', '😰', '😥', '😓', '🤗', '🤔', '🤭', '🤫', '😶', '😐', '😑', '😬', '🙄', '😯', '😦', '😧', '😮', '😲', '😴', '🤤', '😪', '😵', '🤐', '🥴', '🤢', '🤮', '🤧', '😷', '🤒', '🤕', '😈', '👿', '💩', '👻', '💀', '👽', '👾', '🤖', '🎃'],
    animals: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐽', '🐸', '🐵', '🐔', '🐧', '🐦', '🐤', '🐣', '🐥', '🦆', '🦢', '🦉', '🦤', '🦩', '🦚', 'Parrot', '🦜', '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌', '🐞', '🐜', '🦟', '🦂', '🕷', '🕸', '🐢', '🐍', '🦎', '🐙', '🦑', '🦞', '🦀', '🐡', '🐠', '🐟', '🐬', '🐳', '🐋', '🦈', '🐊', '🐅', '🐆', '🦓', '🦍', '🦧', '🐘', '🦛', '🦏', '🐪', '🐫', '🦒', '🦘', '🐃', '🐂', '🐄', '🐎', '🐖', '🐏', '🐑', '🐐', '🦌', '🐕', '🐈', '🐓', '🦃', '🕊', '🐇', '🦝', '🦨', '🦡', '🦦', '🦥'],
    food: ['🍏', '🍎', '🍐', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🫐', '🍈', '🍒', '🍑', '🥭', '🍍', '🥥', '🥝', '🍅', '茄', '🍆', '🥑', '🥦', '🥬', '🥒', '🌶', '🫑', '🌽', '🥕', '🧅', '🧄', '🍄', '🥜', '🌰', '面包', '🍞', '🥐', '🥖', '🥨', '🥯', '🥞', '🧇', '🧀', '🍖', '🍗', '🥩', '🥓', '🍔', '🍟', '🍕', '🌭', '🥪', '🌮', '🌯', '🍳', '🥘', '🍲', '🥣', '🥗', '🍿', ' butter', '🧈', '🧂', '🥫', '🍱', '🍘', '🍙', '🍚', '🍛', '🍜', '🍝', '🍠', '🍢', ' sushi', '🍣', '🍤', '🍥', '🍡', ' dumpling', '🥟', '🍦', '🍧', '🍨', '🍩', '🍪', '🎂', '🍰', '🧁', '🥧', '🍫', '🍬', '🍭', '🍮', '🍯', '🥛', '☕', '🍵', '🍶', '🍷', '🍸', '🍹', '🍺', '🍻', '🥂', '🥃', '🥤', '🧋'],
    activities: ['⚽', '🏀', '🏈', '⚾', '🥎', '🏆', '🥇', '🥈', '🥉', '🏅', '🎫', '🎟', '🎪', '🎨', '🎬', '🎤', '🎧', '🎼', '🎹', '🥁', '🎸', '🎻', '🎲', '♟', '🎯', ' bowling', '🎳', '🎮', '🎰', '🧩'],
    objects: ['⌚', '📱', '💻', '⌨️', '🖱', '💾', '💿', '📀', '🎥', '📺', '📷', '📸', '📹', '🔍', '💡', '🔦', '🏮', '📔', '📕', '📖', '📗', '📘', '📚', '✉️', '📦', '🏷', '✏️', '✒️', '📎', '📏', '📐', '✂️', '🔒', '🔓', '🔑', '🔨', '⛏', '🛠', '🛡', '🔧', '⚙️', '⚖️', '🔗', '⛓', '🧰', '🧪', '🔬', '🔭', '💉', '💊', '🚪', '🛏', '🛋', '🪑', '🚽', '🚿', '🛁', '🧹', '🛒', '🚬'],
    flags: ['🏁', '🚩', '🎌', '🏴', '🏳️', '🏳️‍🌈', '🏴‍☠️', '🇰🇷', '🇺🇸', '🇯🇵', '🇨🇳', '🇩🇪', '🇫🇷', '🇬🇧', '🇮🇹', '🇨🇦', '🇷🇺', '🇧🇷', '🇪🇸', '🇦🇺', '🇮🇳', '🇳🇱', '🇹🇷', '🇸🇪', '🇨🇭', '🇸🇬']
};

// Default Bots Configuration
const BOTS = [
    { id: 'bot-ryan', name: '라이언 🦁', avatar: '🦁', active: true, desc: '친절한 안내봇' },
    { id: 'bot-sally', name: '셀리 🐥', avatar: '🐥', active: true, desc: '디자인 리액션봇' },
    { id: 'bot-excel', name: '엑셀마스터 📊', avatar: '📊', active: true, desc: '수식 계산봇' }
];

// App State
let currentUser = null;
let currentRoom = 'general';
let activeTheme = 'light';
let activeUsers = [];
let messages = [];
let attachedImageBase64 = null;
let channel = null;
let typingTimeout = null;

// DOM Elements
const setupModal = document.getElementById('setup-modal');
const usernameInput = document.getElementById('username-input');
const avatarGrid = document.getElementById('avatar-grid');
const joinBtn = document.getElementById('join-btn');
const messagesContainer = document.getElementById('messages-container');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const themeBtns = document.querySelectorAll('.theme-btn');
const channelItems = document.querySelectorAll('.channel-item');
const userListEl = document.getElementById('user-list');
const userCountEl = document.getElementById('user-count');
const typingIndicator = document.getElementById('typing-indicator');
const typingText = document.getElementById('typing-text');
const imgUploadBtn = document.getElementById('img-upload-btn');
const imageFileInput = document.getElementById('image-file-input');
const attachmentPreview = document.getElementById('attachment-preview');
const previewThumbnail = document.getElementById('preview-thumbnail');
const attachmentName = document.getElementById('attachment-name');
const removeAttachmentBtn = document.getElementById('remove-attachment-btn');
const emojiBtn = document.getElementById('emoji-btn');
const emojiPicker = document.getElementById('emoji-picker');
const emojiListEl = document.getElementById('emoji-list');
const emojiSearch = document.getElementById('emoji-search');
const closeEmojiPicker = document.getElementById('close-emoji-picker');
const textCounter = document.getElementById('text-counter');
const userInfoDisplay = document.getElementById('user-info-display');
const notifSound = document.getElementById('notif-sound');

// Image modal elements
const imageModal = document.getElementById('image-modal');
const modalImg = document.getElementById('modal-img');
const downloadImgBtn = document.getElementById('download-img-btn');
const closeModalBtn = document.querySelector('.close-modal');

// Excel-specific Elements
const excelFormulaInput = document.getElementById('excel-formula-input');
const excelCellAddress = document.getElementById('excel-cell-address');
const excelHeaders = document.getElementById('excel-headers');

// Avatars for Selection in setup
const avatarEmojis = ['🐶', '🐱', '🐰', '🦊', '🐻', '🐼', '🐨', '🐸', '🐵', '🐔', '🐧', '🦄', '🐝', '🐙', '🦖'];
let selectedAvatar = avatarEmojis[0];

// Initialize the Application
document.addEventListener('DOMContentLoaded', () => {
    // Load local storage values if they exist
    initSetupUI();
    loadTheme();
    loadMessages();
    setupEventListeners();
    initEmojiPicker();
});

// Setup Initial Setup Modal UI
function initSetupUI() {
    // Generate avatar grid selection
    avatarGrid.innerHTML = '';
    avatarEmojis.forEach((emoji, index) => {
        const option = document.createElement('div');
        option.className = 'avatar-option' + (index === 0 ? ' selected' : '');
        option.textContent = emoji;
        option.addEventListener('click', () => {
            document.querySelectorAll('.avatar-option').forEach(el => el.classList.remove('selected'));
            option.classList.add('selected');
            selectedAvatar = emoji;
        });
        avatarGrid.appendChild(option);
    });

    // Auto-focus username input
    setTimeout(() => usernameInput.focus(), 300);

    // Enter key support in nickname input
    usernameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            joinBtn.click();
        }
    });
}

// Load and Apply theme
function loadTheme() {
    const savedTheme = localStorage.getItem('chat-theme') || 'light';
    setTheme(savedTheme);
}

function setTheme(theme) {
    activeTheme = theme;
    document.body.className = `theme-${theme}`;
    localStorage.setItem('chat-theme', theme);
    
    // Update theme selector buttons active state
    themeBtns.forEach(btn => {
        if (btn.dataset.theme === theme) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Toggle formula bar & headers visibility which is controlled by CSS class theme-excel
    renderMessages();
}

// Load message history from LocalStorage
function loadMessages() {
    const savedMsg = localStorage.getItem(`chat-messages-${currentRoom}`);
    if (savedMsg) {
        try {
            messages = JSON.parse(savedMsg);
        } catch (e) {
            messages = [];
        }
    } else {
        messages = [];
    }
}

// Save message history to LocalStorage
function saveMessages() {
    localStorage.setItem(`chat-messages-${currentRoom}`, JSON.stringify(messages.slice(-100))); // Keep last 100
}

// Setup all Event Listeners
function setupEventListeners() {
    // Join Chat Room Action
    joinBtn.addEventListener('click', joinChat);

    // Theme Selector Buttons
    themeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            setTheme(btn.dataset.theme);
        });
    });

    // Channel Switching
    channelItems.forEach(item => {
        item.addEventListener('click', () => {
            if (!currentUser) return;
            const newRoom = item.dataset.room;
            if (newRoom === currentRoom) return;

            // Change active class
            channelItems.forEach(el => el.classList.remove('active'));
            item.classList.add('active');

            // Switch room
            currentRoom = newRoom;
            loadMessages();
            renderMessages();
            
            // System notification about switching rooms
            appendSystemMessage(`${currentUser.name}님이 채널을 변경하셨습니다.`);
        });
    });

    // Chat Message Form Submission
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        sendMessage();
    });

    // Chat Area Input character counting and sizing
    chatInput.addEventListener('input', () => {
        const text = chatInput.value;
        textCounter.textContent = `${text.length} / 500`;
        
        // Sync with excel formula bar if Excel theme is active
        if (activeTheme === 'excel') {
            excelFormulaInput.value = text;
        }

        // Auto-expand textarea height
        chatInput.style.height = 'auto';
        chatInput.style.height = (chatInput.scrollHeight) + 'px';

        // Trigger typing indicator
        handleTypingState();
    });

    // Shift+Enter to submit, Enter to submit (without shift)
    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Excel Formula Input sync and send
    excelFormulaInput.addEventListener('input', () => {
        chatInput.value = excelFormulaInput.value;
        textCounter.textContent = `${excelFormulaInput.value.length} / 500`;
        handleTypingState();
    });

    excelFormulaInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            sendMessage();
        }
    });

    // Image Upload triggers
    imgUploadBtn.addEventListener('click', () => {
        imageFileInput.click();
    });

    imageFileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                alert('이미지 파일만 업로드할 수 있습니다.');
                return;
            }
            // Compress and prepare attachment preview
            compressAndPreviewImage(file);
        }
    });

    // Remove Image attachment
    removeAttachmentBtn.addEventListener('click', () => {
        attachedImageBase64 = null;
        imageFileInput.value = '';
        attachmentPreview.style.display = 'none';
    });

    // Emoji Picker toggles
    emojiBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        emojiPicker.style.display = emojiPicker.style.display === 'none' ? 'flex' : 'none';
    });

    closeEmojiPicker.addEventListener('click', () => {
        emojiPicker.style.display = 'none';
    });

    document.addEventListener('click', (e) => {
        if (!emojiPicker.contains(e.target) && e.target !== emojiBtn) {
            emojiPicker.style.display = 'none';
        }
    });

    // Emoji search filter
    emojiSearch.addEventListener('input', () => {
        filterEmojis(emojiSearch.value);
    });

    // Zoom Image click modal
    closeModalBtn.addEventListener('click', () => {
        imageModal.style.display = 'none';
    });

    imageModal.addEventListener('click', (e) => {
        if (e.target === imageModal) {
            imageModal.style.display = 'none';
        }
    });
}

// Initialize emoji picker rendering
function initEmojiPicker() {
    emojiListEl.innerHTML = '';
    
    // Initial load: smileys group
    renderEmojiGroup('smileys');

    // Setup emoji tab switches
    const emojiTabs = document.querySelectorAll('.emoji-tab');
    emojiTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.stopPropagation();
            emojiTabs.forEach(el => el.classList.remove('active'));
            tab.classList.add('active');
            renderEmojiGroup(tab.dataset.group);
            emojiSearch.value = '';
        });
    });
}

function renderEmojiGroup(groupName) {
    emojiListEl.innerHTML = '';
    const emojis = emojiGroups[groupName] || [];
    emojis.forEach(emoji => {
        const emojiItem = document.createElement('span');
        emojiItem.className = 'emoji-item';
        emojiItem.textContent = emoji;
        emojiItem.addEventListener('click', (e) => {
            e.stopPropagation();
            insertEmoji(emoji);
        });
        emojiListEl.appendChild(emojiItem);
    });
}

function insertEmoji(emoji) {
    const startPos = chatInput.selectionStart;
    const endPos = chatInput.selectionEnd;
    const value = chatInput.value;
    
    chatInput.value = value.substring(0, startPos) + emoji + value.substring(endPos);
    chatInput.focus();
    chatInput.selectionStart = chatInput.selectionEnd = startPos + emoji.length;
    
    // Sync with excel formula bar
    if (activeTheme === 'excel') {
        excelFormulaInput.value = chatInput.value;
    }
    
    textCounter.textContent = `${chatInput.value.length} / 500`;
}

function filterEmojis(query) {
    if (!query) {
        // If query is empty, show active group
        const activeTab = document.querySelector('.emoji-tab.active');
        renderEmojiGroup(activeTab.dataset.group);
        return;
    }
    
    emojiListEl.innerHTML = '';
    let count = 0;
    
    // Search in all categories
    for (const group in emojiGroups) {
        emojiGroups[group].forEach(emoji => {
            if (count > 60) return; // Limit results
            // Note: Since emojis don't have English names easily mapped, this is simple matching
            // Or we just show standard set if matching is not possible. For simplicity, we search in general terms
            // Here, we'll just check if query matches some basic keywords, or just display matching emojis if query matches group names.
            // Since standard emoticons search can be complex, we will show all matching group emoticons or simply do standard filtering
            if (group.toLowerCase().includes(query.toLowerCase())) {
                const emojiItem = document.createElement('span');
                emojiItem.className = 'emoji-item';
                emojiItem.textContent = emoji;
                emojiItem.addEventListener('click', () => insertEmoji(emoji));
                emojiListEl.appendChild(emojiItem);
                count++;
            }
        });
    }
}

// Compress Uploaded Image (using Canvas) to ensure quick transfer & local storage compliance (<100KB)
function compressAndPreviewImage(file) {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = function(e) {
        const img = new Image();
        img.src = e.target.result;
        img.onload = function() {
            const canvas = document.createElement('canvas');
            const maxDimension = 500;
            let width = img.width;
            let height = img.height;

            if (width > height) {
                if (width > maxDimension) {
                    height *= maxDimension / width;
                    width = maxDimension;
                }
            } else {
                if (height > maxDimension) {
                    width *= maxDimension / height;
                    height = maxDimension;
                }
            }

            canvas.width = width;
            canvas.height = height;

            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);

            // Compress to JPEG with 0.65 quality
            attachedImageBase64 = canvas.toDataURL('image/jpeg', 0.65);
            
            // Show attachment preview
            previewThumbnail.src = attachedImageBase64;
            attachmentName.textContent = file.name;
            attachmentPreview.style.display = 'flex';
        };
    };
}

// Enter the chat room
function joinChat() {
    const nickname = usernameInput.value.trim();
    if (!nickname) {
        alert('닉네임을 입력해주세요!');
        usernameInput.focus();
        return;
    }

    currentUser = {
        id: 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
        name: nickname,
        avatar: selectedAvatar
    };

    // Close Modal
    setupModal.style.opacity = 0;
    setTimeout(() => {
        setupModal.style.display = 'none';
    }, 200);

    // Initialize BroadcastChannel
    initBroadcastChannel();

    // Display Current User details
    userInfoDisplay.innerHTML = `
        <div class="user-avatar">${currentUser.avatar}</div>
        <div class="user-details">
            <span class="user-name-display">${currentUser.name}</span>
            <span class="user-role-display">온라인</span>
        </div>
    `;

    // Render original messages and add a welcome system notification
    renderMessages();
    appendSystemMessage(`${currentUser.name}님이 대화방에 입장하셨습니다.`);
    
    // Broadcast join to other tabs
    broadcastEvent('join', { user: currentUser });

    // Set up bots
    updateUsersList();

    // Excel address update
    updateExcelAddress();
}

// Setup BroadcastChannel for real-time tab to tab communication
function initBroadcastChannel() {
    channel = new BroadcastChannel('sync_chat_channel');
    
    // Listen for events
    channel.onmessage = (event) => {
        const { type, data } = event.data;
        
        switch (type) {
            case 'join':
                // Other tab joined, add to active users
                addActiveUser(data.user);
                // Reply with our presence so the new tab knows about us
                broadcastEvent('presence', { user: currentUser, to: data.user.id });
                appendSystemMessage(`${data.user.name}님이 대화방에 들어왔습니다.`);
                break;
                
            case 'presence':
                // Someone told us they are online, check if it's for us
                if (data.to === currentUser.id) {
                    addActiveUser(data.user);
                }
                break;

            case 'leave':
                // Someone left
                removeActiveUser(data.userId);
                const leavingUser = activeUsers.find(u => u.id === data.userId);
                if (leavingUser) {
                    appendSystemMessage(`${leavingUser.name}님이 대화방을 나갔습니다.`);
                }
                break;

            case 'message':
                // Received message from another tab, verify room matches
                if (data.message.room === currentRoom) {
                    messages.push(data.message);
                    saveMessages();
                    renderMessages();
                    playAlertSound();
                }
                break;

            case 'typing':
                // Show typing indicator
                handleIncomingTyping(data);
                break;
        }
    };

    // Broadcast leave on close/unload
    window.addEventListener('beforeunload', () => {
        broadcastEvent('leave', { userId: currentUser.id });
    });
}

// Broadcast helper
function broadcastEvent(type, data) {
    if (channel) {
        channel.postMessage({ type, data });
    }
}

// Add user to active users list
function addActiveUser(user) {
    if (!activeUsers.some(u => u.id === user.id) && user.id !== currentUser.id) {
        activeUsers.push(user);
        updateUsersList();
    }
}

// Remove user from active users list
function removeActiveUser(userId) {
    activeUsers = activeUsers.filter(u => u.id !== userId);
    updateUsersList();
}

// Update the user list sidebar
function updateUsersList() {
    userListEl.innerHTML = '';
    
    // Add current user first
    const selfEl = document.createElement('li');
    selfEl.className = 'user-item';
    selfEl.innerHTML = `
        <div class="user-item-avatar">${currentUser.avatar}</div>
        <span>${currentUser.name} (나)</span>
        <div class="user-status-dot"></div>
    `;
    userListEl.appendChild(selfEl);

    // Add online users
    activeUsers.forEach(user => {
        const userEl = document.createElement('li');
        userEl.className = 'user-item';
        userEl.innerHTML = `
            <div class="user-item-avatar">${user.avatar}</div>
            <span>${user.name}</span>
            <div class="user-status-dot" id="dot-${user.id}"></div>
        `;
        userListEl.appendChild(userEl);
    });

    // Add bots
    BOTS.forEach(bot => {
        const botEl = document.createElement('li');
        botEl.className = 'user-item';
        botEl.innerHTML = `
            <div class="user-item-avatar">${bot.avatar}</div>
            <span>${bot.name} <small style="color:var(--text-secondary);font-size:10px">🤖봇</small></span>
            <div class="user-status-dot" style="background-color: #8c8c8c;"></div>
        `;
        userListEl.appendChild(botEl);
    });

    // Update total count
    userCountEl.textContent = 1 + activeUsers.length + BOTS.length;
}

// Handling Typing Indicators
function handleTypingState() {
    if (typingTimeout) clearTimeout(typingTimeout);

    broadcastEvent('typing', {
        userId: currentUser.id,
        username: currentUser.name,
        isTyping: true
    });

    typingTimeout = setTimeout(() => {
        broadcastEvent('typing', {
            userId: currentUser.id,
            username: currentUser.name,
            isTyping: false
        });
    }, 1500);
}

// Recieving Typing event from other tabs
const incomingTypingState = {};
function handleIncomingTyping(data) {
    const { userId, username, isTyping } = data;
    
    // Track states
    if (isTyping) {
        incomingTypingState[userId] = username;
        // Pulse status dot
        const dot = document.getElementById(`dot-${userId}`);
        if (dot) dot.classList.add('typing');
    } else {
        delete incomingTypingState[userId];
        const dot = document.getElementById(`dot-${userId}`);
        if (dot) dot.classList.remove('typing');
    }

    // Update main text indicator
    const typingUsers = Object.values(incomingTypingState);
    if (typingUsers.length > 0) {
        typingText.textContent = `${typingUsers.join(', ')}님이 입력하고 있습니다...`;
        typingIndicator.style.display = 'flex';
    } else {
        typingIndicator.style.display = 'none';
    }
}

// Play notification sound
function playAlertSound() {
    try {
        notifSound.currentTime = 0;
        notifSound.volume = 0.4;
        notifSound.play().catch(e => console.log('Audio autoplay blocked or file issue: ', e));
    } catch (e) {
        // Silent catch
    }
}

// Send Chat Message
function sendMessage() {
    const text = chatInput.value.trim();
    
    // Can't send empty messages unless there's an image
    if (!text && !attachedImageBase64) return;

    // Create message object
    const newMsg = {
        id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
        senderId: currentUser.id,
        senderName: currentUser.name,
        senderAvatar: currentUser.avatar,
        text: text,
        image: attachedImageBase64,
        time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false }),
        room: currentRoom,
        type: 'user'
    };

    // Store, Broadcast, Render
    messages.push(newMsg);
    saveMessages();
    renderMessages();
    
    broadcastEvent('message', { message: newMsg });

    // Reset Form inputs
    chatInput.value = '';
    excelFormulaInput.value = '';
    textCounter.textContent = '0 / 500';
    attachedImageBase64 = null;
    attachmentPreview.style.display = 'none';
    imageFileInput.value = '';
    emojiPicker.style.display = 'none';
    
    // Reset textarea sizing
    chatInput.style.height = 'auto';
    
    // Clear our typing state
    if (typingTimeout) clearTimeout(typingTimeout);
    broadcastEvent('typing', { userId: currentUser.id, username: currentUser.name, isTyping: false });

    // Check Excel formulas or keywords to trigger bots
    handleBotTriggers(newMsg);

    // Excel address update
    updateExcelAddress();
}

// Append System alerts to screen and save
function appendSystemMessage(text) {
    const sysMsg = {
        id: 'sys_' + Date.now(),
        senderId: 'system',
        senderName: 'SYSTEM',
        text: text,
        time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false }),
        room: currentRoom,
        type: 'system'
    };
    messages.push(sysMsg);
    saveMessages();
    renderMessages();
}

// Update cell pointer in excel theme (e.g. C12)
function updateExcelAddress() {
    const nextRow = messages.length + 1;
    excelCellAddress.textContent = `C${nextRow}`;
}

// RENDER ALL MESSAGES DYNAMICALLY ACCORDING TO THEME
function renderMessages() {
    // Save scroll height to restore later
    const shouldScroll = messagesContainer.scrollHeight - messagesContainer.scrollTop <= messagesContainer.clientHeight + 100;
    
    messagesContainer.innerHTML = '';

    if (messages.length === 0) {
        messagesContainer.innerHTML = `
            <div class="welcome-banner">
                <h3>📢 SyncChat에 오신 것을 환영합니다!</h3>
                <p>메시지를 전송하여 다른 이용자들과 대화를 나눠보세요.</p>
                <p style="font-size:12px; margin-top:8px; color: var(--text-secondary);">팁: 테마 버튼을 클릭하여 시트나 다크 테마로 전환할 수 있습니다.</p>
            </div>
        `;
        return;
    }

    if (activeTheme === 'excel') {
        // Excel spreadsheet render mode
        messages.forEach((msg, idx) => {
            const rowNum = idx + 1;
            const rowEl = document.createElement('div');
            rowEl.className = 'excel-row';
            rowEl.dataset.row = rowNum;
            rowEl.dataset.msgId = msg.id;

            // Highlight selected row cell when clicked
            rowEl.addEventListener('click', () => {
                document.querySelectorAll('.excel-row').forEach(r => r.classList.remove('selected-cell-row'));
                rowEl.classList.add('selected-cell-row');
                excelCellAddress.textContent = `C${rowNum}`;
                
                // Show message contents in formula bar
                if (msg.type === 'user') {
                    excelFormulaInput.value = msg.text || (msg.image ? '=IMAGE("FILE")' : '');
                } else {
                    excelFormulaInput.value = msg.text;
                }
            });

            if (msg.type === 'system') {
                rowEl.innerHTML = `
                    <div class="excel-row-num">${rowNum}</div>
                    <div class="excel-cell time-cell">${msg.time}</div>
                    <div class="excel-cell sender-cell"><span class="excel-avatar-badge">📢</span> SYSTEM</div>
                    <div class="excel-cell content-cell" style="font-style: italic; color: #8a6d3b;">${msg.text}</div>
                    <div class="excel-cell status-cell">SYSTEM</div>
                `;
            } else {
                const isSelf = msg.senderId === currentUser?.id;
                let contentHTML = msg.text;
                if (msg.image) {
                    contentHTML = `
                        <div>${msg.text ? msg.text + '<br>' : ''}</div>
                        <img src="${msg.image}" class="message-image" alt="Uploaded Image" onclick="zoomImage('${msg.image}')">
                    `;
                }

                rowEl.innerHTML = `
                    <div class="excel-row-num">${rowNum}</div>
                    <div class="excel-cell time-cell">${msg.time}</div>
                    <div class="excel-cell sender-cell" style="color: ${isSelf ? '#107c41' : '#0066cc'}">
                        <span class="excel-avatar-badge">${msg.senderAvatar}</span> ${msg.senderName}
                    </div>
                    <div class="excel-cell content-cell">${contentHTML}</div>
                    <div class="excel-cell status-cell" style="color: #107c41;">SUCCESS</div>
                `;
            }
            messagesContainer.appendChild(rowEl);
        });

        // Add 15 extra blank rows at the end to make it look like a real Excel sheet!
        const startBlankIndex = messages.length + 1;
        for (let i = 0; i < 15; i++) {
            const rowNum = startBlankIndex + i;
            const blankRow = document.createElement('div');
            blankRow.className = 'excel-row';
            blankRow.innerHTML = `
                <div class="excel-row-num">${rowNum}</div>
                <div class="excel-cell time-cell"></div>
                <div class="excel-cell sender-cell"></div>
                <div class="excel-cell content-cell"></div>
                <div class="excel-cell status-cell"></div>
            `;
            messagesContainer.appendChild(blankRow);
        }

    } else {
        // Standard Bubble render mode (Light / Dark)
        messages.forEach(msg => {
            if (msg.type === 'system') {
                const sysEl = document.createElement('div');
                sysEl.className = 'message-system';
                sysEl.textContent = msg.text;
                messagesContainer.appendChild(sysEl);
            } else {
                const isSelf = msg.senderId === currentUser?.id;
                const wrapper = document.createElement('div');
                wrapper.className = `message-wrapper ${isSelf ? 'self' : 'other'}`;

                // User Avatar
                const avatarEl = document.createElement('div');
                avatarEl.className = 'message-avatar';
                avatarEl.textContent = msg.senderAvatar;

                // Message Contents
                const groupEl = document.createElement('div');
                groupEl.className = 'message-content-group';

                const infoEl = document.createElement('div');
                infoEl.className = 'message-info';
                infoEl.innerHTML = `
                    <span class="message-sender">${msg.senderName}</span>
                    <span class="message-time">${msg.time}</span>
                `;

                const bubbleEl = document.createElement('div');
                bubbleEl.className = 'message-bubble';
                
                let innerHTML = '';
                if (msg.text) {
                    innerHTML += `<div>${msg.text}</div>`;
                }
                if (msg.image) {
                    innerHTML += `<img src="${msg.image}" class="message-image" alt="Uploaded Image" onclick="zoomImage('${msg.image}')">`;
                }
                bubbleEl.innerHTML = innerHTML;

                groupEl.appendChild(infoEl);
                groupEl.appendChild(bubbleEl);
                
                wrapper.appendChild(avatarEl);
                wrapper.appendChild(groupEl);
                
                messagesContainer.appendChild(wrapper);
            }
        });
    }

    // Scroll to bottom
    if (shouldScroll) {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}

// Function to handle Image zooming
window.zoomImage = function(src) {
    modalImg.src = src;
    downloadImgBtn.href = src;
    imageModal.style.display = 'flex';
};

// ==========================================
// BOT LOGIC & AUTOMATIONS
// ==========================================

function handleBotTriggers(userMsg) {
    if (userMsg.senderId !== currentUser.id) return; // Only trigger for client messages

    const msgText = userMsg.text.trim();
    
    // 1. Excel Formula Parsing Engine (ExcelMaster bot)
    if (msgText.startsWith('=')) {
        simulateBotTyping('bot-excel', () => {
            const result = evaluateFormula(msgText);
            let botReply = '';
            
            if (result !== null) {
                botReply = `📊 수식 결과: **${result}** 입니다. (수식: \`${msgText}\`)`;
            } else {
                botReply = `📊 수식을 평가할 수 없습니다. \`=SUM(1, 2, 3)\`, \`=AVERAGE(10, 20)\`, \`=UPPER("hello")\`, \`=LEN("text")\` 또는 단순 사칙연산(\`=5*20+3\`)을 입력해 보세요.`;
            }
            sendBotMessage('bot-excel', botReply);
        });
        return;
    }

    // 2. Greetings Ryan Trigger
    if (msgText.includes('안녕') || msgText.includes('반가워') || msgText.includes('하이') || msgText.toLowerCase().includes('hello') || msgText.toLowerCase().includes('hi')) {
        simulateBotTyping('bot-ryan', () => {
            const replies = [
                `반갑습니다! ${currentUser.name}님! 오늘 대화방에 오신 걸 환영해요. 👋 다른 브라우저 탭을 열면 실시간 대화도 테스트할 수 있답니다!`,
                `안녕하세요, ${currentUser.name}님! 🦁 기분 좋은 하루 보내고 계신가요?`,
                `반가워요, ${currentUser.name}님! 채팅방이 더 북적여서 좋네요. 궁금한 게 있으시면 언제든 편하게 말 걸어주세요!`
            ];
            const chosen = replies[Math.floor(Math.random() * replies.length)];
            sendBotMessage('bot-ryan', chosen);
        });
    }

    // 3. Sally Image uploaded response
    if (userMsg.image) {
        simulateBotTyping('bot-sally', () => {
            const imageReplies = [
                `와! 대박이네요! 🎨 디자인 감각이 아주 뛰어나신데요?`,
                `앗, 멋진 이미지네요! ✨ 공유해주셔서 감사해요!`,
                `오.. 색감이 정말 매력적인 이미지예요! 어디서 찾으셨나요? 🖼️`
            ];
            const chosen = imageReplies[Math.floor(Math.random() * imageReplies.length)];
            sendBotMessage('bot-sally', chosen);
        });
    }

    // 4. Excel theme specific alert (from ExcelMaster)
    if (activeTheme === 'excel' && (msgText.includes('엑셀') || msgText.includes('시트') || msgText.includes('테마'))) {
        simulateBotTyping('bot-excel', () => {
            sendBotMessage('bot-excel', `📊 엑셀 테마에서는 진짜 엑셀 시트처럼 작동합니다! 아무 셀(메시지 행)이나 클릭해보세요. 상단 수식 입력줄(fx)에 내용이 로드되며, 주소창(C3 등)도 자동으로 변경됩니다. 수식(=SUM 등)도 입력해보세요!`);
        });
    }
}

// Simulate bot typing dot effect
function simulateBotTyping(botId, callback) {
    const bot = BOTS.find(b => b.id === botId);
    if (!bot) return;

    // Show indicator
    setTimeout(() => {
        // Trigger typing
        broadcastEvent('typing', { userId: bot.id, username: bot.name, isTyping: true });
        
        // Also show on current tab visually
        handleIncomingTyping({ userId: bot.id, username: bot.name, isTyping: true });
        
        setTimeout(() => {
            // Remove typing indicator
            broadcastEvent('typing', { userId: bot.id, username: bot.name, isTyping: false });
            handleIncomingTyping({ userId: bot.id, username: bot.name, isTyping: false });
            
            // Execute message callback
            callback();
        }, 1500); // 1.5 seconds simulated typing
    }, 400); // Small initial delay
}

// Send actual bot message
function sendBotMessage(botId, text) {
    const bot = BOTS.find(b => b.id === botId);
    if (!bot) return;

    const botMsg = {
        id: 'msg_bot_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
        senderId: bot.id,
        senderName: bot.name,
        senderAvatar: bot.avatar,
        text: text,
        image: null,
        time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false }),
        room: currentRoom,
        type: 'user'
    };

    messages.push(botMsg);
    saveMessages();
    renderMessages();
    playAlertSound();
    
    // Broadcast bot message as well so other tabs see it
    broadcastEvent('message', { message: botMsg });
}

// EVALUATE EXCEL FORMULAS HELPERS
function evaluateFormula(formulaText) {
    if (!formulaText.startsWith('=')) return null;
    const cleanFormula = formulaText.substring(1).trim();
    
    // Try to match function like SUM(10, 20, 30) or UPPER("hello")
    const match = cleanFormula.match(/^([A-Z]+)\((.*)\)$/i);
    if (!match) {
        // Try evaluating simple math if it's just numbers & math symbols
        try {
            if (/^[0-9+\-*/().\s]+$/.test(cleanFormula)) {
                // Safe evaluation via Function constructor inside sandboxed environment
                const res = Function(`"use strict"; return (${cleanFormula})`)();
                return typeof res === 'number' ? parseFloat(res.toFixed(4)) : res;
            }
        } catch(e) {
            return "ERR: #VALUE!";
        }
        return null;
    }
    
    const funcName = match[1].toUpperCase();
    const argsStr = match[2];
    
    // Parse arguments respecting commas inside string double quotes
    const args = [];
    let currentArg = "";
    let inQuotes = false;
    for (let i = 0; i < argsStr.length; i++) {
        const char = argsStr[i];
        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
            args.push(currentArg.trim());
            currentArg = "";
        } else {
            currentArg += char;
        }
    }
    if (currentArg.trim() !== "") {
        args.push(currentArg.trim());
    }
    
    // Parse strings and convert numeric inputs
    const resolveArgs = args.map(arg => {
        if (arg.startsWith('"') && arg.endsWith('"')) {
            return arg.slice(1, -1);
        }
        const num = Number(arg);
        return isNaN(num) ? arg : num;
    });

    try {
        switch (funcName) {
            case 'SUM':
                return resolveArgs.reduce((acc, val) => acc + (Number(val) || 0), 0);
            case 'AVERAGE':
                if (resolveArgs.length === 0) return 0;
                const sum = resolveArgs.reduce((acc, val) => acc + (Number(val) || 0), 0);
                return parseFloat((sum / resolveArgs.length).toFixed(4));
            case 'UPPER':
                return String(resolveArgs[0]).toUpperCase();
            case 'LOWER':
                return String(resolveArgs[0]).toLowerCase();
            case 'CONCAT':
                return resolveArgs.join('');
            case 'LEN':
                return String(resolveArgs[0]).length;
            case 'RAND':
                return Math.random().toFixed(4);
            case 'NOW':
                return new Date().toLocaleString();
            default:
                return `ERR: #NAME? (지원안함: ${funcName})`;
        }
    } catch (e) {
        return "ERR: #DIV/0!";
    }
}
