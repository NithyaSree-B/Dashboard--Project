// Tab switching functionality
document.addEventListener('DOMContentLoaded', function() {
    const sidebarLinks = document.querySelectorAll('.sidebar a');
    const tabContents = document.querySelectorAll('.tab-content');

    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and tabs
            sidebarLinks.forEach(l => l.classList.remove('active'));
            tabContents.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked link and corresponding tab
            this.classList.add('active');
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Set default active tab
    document.querySelector('.sidebar a[data-tab="overview"]').classList.add('active');
    document.getElementById('overview').classList.add('active');

    // Logout functionality
    document.getElementById('logout-btn').addEventListener('click', function() {
        alert('Logged out successfully!');
        // In a real app, this would redirect to login page
    });

    // Grade form submission
    document.getElementById('grade-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const student = document.getElementById('student-select').value;
        const assignment = document.getElementById('assignment').value;
        const grade = document.getElementById('grade').value;
        
        if (assignment && grade) {
            const gradeList = document.getElementById('grade-list');
            const gradeItem = document.createElement('div');
            gradeItem.className = 'grade-item';
            gradeItem.innerHTML = `
                <p><strong>Student:</strong> ${student.replace('-', ' ').toUpperCase()}</p>
                <p><strong>Assignment:</strong> ${assignment}</p>
                <p><strong>Grade:</strong> ${grade}/100</p>
                <hr>
            `;
            gradeList.appendChild(gradeItem);
            
            // Clear form
            this.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });

    // Announcement form submission
    document.getElementById('announcement-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = document.getElementById('announcement-title').value;
        const content = document.getElementById('announcement-content').value;
        
        if (title && content) {
            const announcementList = document.getElementById('announcement-list');
            const announcementItem = document.createElement('div');
            announcementItem.className = 'announcement-item';
            announcementItem.innerHTML = `
                <h3>${title}</h3>
                <p>${content}</p>
                <small>Posted on ${new Date().toLocaleDateString()}</small>
                <hr>
            `;
            announcementList.appendChild(announcementItem);
            
            // Clear form
            this.reset();
        } else {
            alert('Please fill in title and content.');
        }
    });
});