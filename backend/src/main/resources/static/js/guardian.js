// Guardian Page JavaScript

var mockGuardians = [
    { id: '1', name: 'Robert Wilson', email: 'robert.wilson@email.com', phone: '+44 7700 800001', youthPlayer: 'Emma Wilson', relationship: 'parent' },
    { id: '2', name: 'Susan Davis', email: 'susan.davis@email.com', phone: '+44 7700 800002', youthPlayer: 'Sarah Davis', relationship: 'parent' },
    { id: '3', name: 'Margaret Taylor', email: 'margaret.taylor@email.com', phone: '+44 7700 800003', youthPlayer: 'James Taylor', relationship: 'guardian' }
];

var filteredGuardians = [];

document.addEventListener('DOMContentLoaded', function() {
    if (!requireAuth()) {
        return;
    }
    
    var user = getCurrentUser();
    if (user.role !== 'membership_assistant') {
        showAlert('You do not have permission to access this page', 'error');
        setTimeout(function() {
            window.location.href = '../dashboard/dashboard.html';
        }, 2000);
        return;
    }
    
    var userNameEl = document.getElementById('userName');
    if (userNameEl) {
        userNameEl.textContent = user.name || user.username;
    }
    
    filteredGuardians = mockGuardians.slice();
    renderGuardians();
    
    document.getElementById('guardianForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveGuardian();
    });
});

function searchGuardians() {
    var nameSearch = document.getElementById('searchName').value.toLowerCase();
    
    filteredGuardians = mockGuardians.filter(function(guardian) {
        return !nameSearch || guardian.name.toLowerCase().indexOf(nameSearch) !== -1;
    });
    
    renderGuardians();
}

function resetSearch() {
    document.getElementById('searchName').value = '';
    filteredGuardians = mockGuardians.slice();
    renderGuardians();
}

function renderGuardians() {
    var tbody = document.getElementById('guardianTableBody');
    tbody.innerHTML = '';
    
    for (var i = 0; i < filteredGuardians.length; i++) {
        var guardian = filteredGuardians[i];
        var row = document.createElement('tr');
        
        row.innerHTML = 
            '<td>' + guardian.id + '</td>' +
            '<td>' + guardian.name + '</td>' +
            '<td>' + guardian.email + '</td>' +
            '<td>' + (guardian.phone || '-') + '</td>' +
            '<td>' + guardian.youthPlayer + '</td>' +
            '<td>' + getRelationshipLabel(guardian.relationship) + '</td>' +
            '<td>' +
                '<button class="action-btn edit" onclick="editGuardian(\'' + guardian.id + '\')">Edit</button>' +
                '<button class="action-btn delete" onclick="deleteGuardian(\'' + guardian.id + '\')">Delete</button>' +
            '</td>';
        
        tbody.appendChild(row);
    }
}

function getRelationshipLabel(relationship) {
    var labels = {
        'parent': 'Parent',
        'guardian': 'Legal Guardian',
        'other': 'Other'
    };
    return labels[relationship] || relationship;
}

function openAddModal() {
    document.getElementById('modalTitle').textContent = 'Add Guardian';
    document.getElementById('guardianForm').reset();
    document.getElementById('guardianId').value = '';
    showModal('guardianModal');
}

function editGuardian(id) {
    var guardian = null;
    for (var i = 0; i < mockGuardians.length; i++) {
        if (mockGuardians[i].id === id) {
            guardian = mockGuardians[i];
            break;
        }
    }
    
    if (!guardian) {
        showAlert('Guardian not found', 'error');
        return;
    }
    
    document.getElementById('modalTitle').textContent = 'Edit Guardian';
    document.getElementById('guardianId').value = guardian.id;
    document.getElementById('guardianName').value = guardian.name;
    document.getElementById('guardianEmail').value = guardian.email;
    document.getElementById('guardianPhone').value = guardian.phone || '';
    document.getElementById('relationship').value = guardian.relationship;
    
    showModal('guardianModal');
}

function deleteGuardian(id) {
    if (!confirm('Are you sure you want to delete this guardian?')) {
        return;
    }
    
    for (var i = 0; i < mockGuardians.length; i++) {
        if (mockGuardians[i].id === id) {
            mockGuardians.splice(i, 1);
            break;
        }
    }
    
    filteredGuardians = mockGuardians.slice();
    renderGuardians();
    showAlert('Guardian deleted successfully', 'success');
}

function saveGuardian() {
    var guardianId = document.getElementById('guardianId').value;
    var name = document.getElementById('guardianName').value.trim();
    var email = document.getElementById('guardianEmail').value.trim();
    var phone = document.getElementById('guardianPhone').value.trim();
    var relationship = document.getElementById('relationship').value;
    
    if (!name || !email || !relationship) {
        showAlert('Please fill in all required fields', 'error');
        return;
    }
    
    if (guardianId) {
        for (var i = 0; i < mockGuardians.length; i++) {
            if (mockGuardians[i].id === guardianId) {
                mockGuardians[i].name = name;
                mockGuardians[i].email = email;
                mockGuardians[i].phone = phone;
                mockGuardians[i].relationship = relationship;
                break;
            }
        }
        showAlert('Guardian updated successfully', 'success');
    } else {
        var newGuardian = {
            id: generateId(),
            name: name,
            email: email,
            phone: phone,
            youthPlayer: 'Emma Wilson',
            relationship: relationship
        };
        mockGuardians.push(newGuardian);
        showAlert('Guardian added successfully', 'success');
    }
    
    closeModal();
    filteredGuardians = mockGuardians.slice();
    renderGuardians();
}

function closeModal() {
    hideModal('guardianModal');
}
