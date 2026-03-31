// Fee Records Page JavaScript

var mockFees = [
    { id: '1', memberId: '1', memberName: 'John Smith', feeType: 'annual', amount: 150.00, dueDate: '2026-03-01', paidDate: '2026-02-28', status: 'paid', paymentMethod: 'card' },
    { id: '2', memberId: '2', memberName: 'Emma Wilson', feeType: 'annual', amount: 100.00, dueDate: '2026-03-01', paidDate: null, status: 'pending', paymentMethod: '' },
    { id: '3', memberId: '3', memberName: 'Michael Brown', feeType: 'monthly', amount: 25.00, dueDate: '2026-03-01', paidDate: '2026-03-05', status: 'paid', paymentMethod: 'cash' },
    { id: '4', memberId: '4', memberName: 'Sarah Davis', feeType: 'annual', amount: 100.00, dueDate: '2026-02-01', paidDate: null, status: 'overdue', paymentMethod: '' },
    { id: '5', memberId: '5', memberName: 'David Johnson', feeType: 'training', amount: 50.00, dueDate: '2026-03-15', paidDate: '2026-03-14', status: 'paid', paymentMethod: 'bank' }
];

var filteredFees = [];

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
    
    filteredFees = mockFees.slice();
    renderFees();
    calculateTotals();
    
    document.getElementById('feeForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveFee();
    });
});

function searchFees() {
    var nameSearch = document.getElementById('searchName').value.toLowerCase();
    var statusSearch = document.getElementById('searchStatus').value;
    
    filteredFees = mockFees.filter(function(fee) {
        var nameMatch = !nameSearch || fee.memberName.toLowerCase().indexOf(nameSearch) !== -1;
        var statusMatch = !statusSearch || fee.status === statusSearch;
        return nameMatch && statusMatch;
    });
    
    renderFees();
}

function resetSearch() {
    document.getElementById('searchName').value = '';
    document.getElementById('searchStatus').value = '';
    filteredFees = mockFees.slice();
    renderFees();
}

function renderFees() {
    var tbody = document.getElementById('feeTableBody');
    tbody.innerHTML = '';
    
    for (var i = 0; i < filteredFees.length; i++) {
        var fee = filteredFees[i];
        var row = document.createElement('tr');
        
        row.innerHTML = 
            '<td>' + fee.id + '</td>' +
            '<td>' + fee.memberName + '</td>' +
            '<td>' + getFeeTypeLabel(fee.feeType) + '</td>' +
            '<td>£' + fee.amount.toFixed(2) + '</td>' +
            '<td>' + formatDate(fee.dueDate) + '</td>' +
            '<td>' + (fee.paidDate ? formatDate(fee.paidDate) : '-') + '</td>' +
            '<td><span class="badge ' + getFeeStatusBadge(fee.status) + '">' + getFeeStatusLabel(fee.status) + '</span></td>' +
            '<td>' +
                '<button class="action-btn edit" onclick="editFee(\'' + fee.id + '\')">Edit</button>' +
                (fee.status === 'pending' || fee.status === 'overdue' ? '<button class="action-btn view" onclick="markPaid(\'' + fee.id + '\')">Mark Paid</button>' : '') +
            '</td>';
        
        tbody.appendChild(row);
    }
}

function getFeeTypeLabel(type) {
    var labels = {
        'annual': 'Annual Membership',
        'monthly': 'Monthly Fee',
        'training': 'Training Fee',
        'other': 'Other'
    };
    return labels[type] || type;
}

function getFeeStatusLabel(status) {
    var labels = {
        'paid': 'Paid',
        'pending': 'Pending',
        'overdue': 'Overdue'
    };
    return labels[status] || status;
}

function getFeeStatusBadge(status) {
    var badges = {
        'paid': 'badge-success',
        'pending': 'badge-warning',
        'overdue': 'badge-danger'
    };
    return badges[status] || 'badge-info';
}

function calculateTotals() {
    var collected = 0;
    var pending = 0;
    var overdue = 0;
    
    for (var i = 0; i < mockFees.length; i++) {
        if (mockFees[i].status === 'paid') {
            collected += mockFees[i].amount;
        } else if (mockFees[i].status === 'pending') {
            pending += mockFees[i].amount;
        } else if (mockFees[i].status === 'overdue') {
            overdue += mockFees[i].amount;
        }
    }
    
    document.getElementById('totalCollected').textContent = '£' + collected.toFixed(2);
    document.getElementById('totalPending').textContent = '£' + pending.toFixed(2);
    document.getElementById('totalOverdue').textContent = '£' + overdue.toFixed(2);
}

function openAddModal() {
    document.getElementById('modalTitle').textContent = 'Record Payment';
    document.getElementById('feeForm').reset();
    document.getElementById('feeId').value = '';
    showModal('feeModal');
}

function editFee(id) {
    var fee = null;
    for (var i = 0; i < mockFees.length; i++) {
        if (mockFees[i].id === id) {
            fee = mockFees[i];
            break;
        }
    }
    
    if (!fee) {
        showAlert('Fee record not found', 'error');
        return;
    }
    
    document.getElementById('modalTitle').textContent = 'Edit Fee Record';
    document.getElementById('feeId').value = fee.id;
    document.getElementById('memberId').value = fee.memberId;
    document.getElementById('feeType').value = fee.feeType;
    document.getElementById('amount').value = fee.amount;
    document.getElementById('dueDate').value = fee.dueDate;
    document.getElementById('paidDate').value = fee.paidDate || '';
    document.getElementById('paymentMethod').value = fee.paymentMethod || '';
    
    showModal('feeModal');
}

function markPaid(id) {
    for (var i = 0; i < mockFees.length; i++) {
        if (mockFees[i].id === id) {
            mockFees[i].status = 'paid';
            mockFees[i].paidDate = new Date().toISOString().split('T')[0];
            break;
        }
    }
    
    filteredFees = mockFees.slice();
    renderFees();
    calculateTotals();
    showAlert('Payment marked as paid', 'success');
}

function saveFee() {
    var feeId = document.getElementById('feeId').value;
    var memberId = document.getElementById('memberId').value;
    var feeType = document.getElementById('feeType').value;
    var amount = parseFloat(document.getElementById('amount').value);
    var dueDate = document.getElementById('dueDate').value;
    var paidDate = document.getElementById('paidDate').value;
    var paymentMethod = document.getElementById('paymentMethod').value;
    
    if (!memberId || !feeType || !amount || !dueDate) {
        showAlert('Please fill in all required fields', 'error');
        return;
    }
    
    var status = paidDate ? 'paid' : 'pending';
    
    if (feeId) {
        for (var i = 0; i < mockFees.length; i++) {
            if (mockFees[i].id === feeId) {
                mockFees[i].feeType = feeType;
                mockFees[i].amount = amount;
                mockFees[i].dueDate = dueDate;
                mockFees[i].paidDate = paidDate || null;
                mockFees[i].status = status;
                mockFees[i].paymentMethod = paymentMethod;
                break;
            }
        }
        showAlert('Fee record updated successfully', 'success');
    } else {
        var newFee = {
            id: generateId(),
            memberId: memberId,
            memberName: 'John Smith',
            feeType: feeType,
            amount: amount,
            dueDate: dueDate,
            paidDate: paidDate || null,
            status: status,
            paymentMethod: paymentMethod
        };
        mockFees.push(newFee);
        showAlert('Fee record added successfully', 'success');
    }
    
    closeModal();
    filteredFees = mockFees.slice();
    renderFees();
    calculateTotals();
}

function closeModal() {
    hideModal('feeModal');
}
