document.getElementById('verifyForm').addEventListener('submit', function(e) {
    const code = document.querySelector('input[name="code"]').value;
    if (!/^\d{6}$/.test(code)) {
        alert("Please enter a valid 6-digit code.");
        e.preventDefault();
    }
});
