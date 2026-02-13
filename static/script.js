// Dashboard Logic
async function fetchStats() {
    try {
        const response = await fetch('/api/stats');
        const data = await response.json();
        
        document.getElementById('stat-users').innerText = data.users || 0;
        document.getElementById('stat-groups').innerText = data.groups || 0;
        document.getElementById('stat-broadcasts').innerText = data.broadcasts || 0;
        document.getElementById('stat-uptime').innerText = data.uptime || '00:00:00';
        
        const statusDot = document.getElementById('bot-status-dot');
        const statusText = document.getElementById('bot-status-text');
        
        if (data.status === 'online') {
            statusDot.classList.add('online');
            statusText.innerText = 'Online';
        } else {
            statusDot.classList.remove('online');
            statusText.innerText = 'Offline';
        }
    } catch (error) {
        console.error('Failed to fetch stats:', error);
    }
}

async function fetchLogs() {
    try {
        const response = await fetch('/api/logs');
        const logs = await response.json();
        const container = document.getElementById('logs-container');
        
        container.innerHTML = logs.map(log => {
            let type = 'info';
            if (log.toLowerCase().includes('error')) type = 'error';
            if (log.toLowerCase().includes('warn')) type = 'warn';
            if (log.toLowerCase().includes('system')) type = 'system';
            
            return `<div class="log-entry ${type}">${log}</div>`;
        }).join('');
        
        container.scrollTop = container.scrollHeight;
    } catch (error) {
        console.error('Failed to fetch logs:', error);
    }
}

async function sendBroadcast(target) {
    const msg = document.getElementById('broadcast-msg').value;
    if (!msg) return alert('Please enter a message!');
    
    try {
        const response = await fetch('/api/broadcast', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ target, message: msg })
        });
        const result = await response.json();
        if (result.success) {
            alert('Broadcast started successfully!');
            document.getElementById('broadcast-msg').value = '';
        } else {
            alert('Failed to send broadcast: ' + result.error);
        }
    } catch (error) {
        alert('Error sending broadcast');
    }
}

async function controlBot(action) {
    if (!confirm(`Are you sure you want to ${action.replace('_', ' ')}?`)) return;
    
    try {
        const response = await fetch('/api/control', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action })
        });
        const result = await response.json();
        if (result.success) {
            alert('Action completed: ' + action);
        }
    } catch (error) {
        alert('Error executing control action');
    }
}

// Auto-update every 5 seconds
setInterval(fetchStats, 5000);
setInterval(fetchLogs, 5000);

// Initial call
fetchStats();
fetchLogs();
