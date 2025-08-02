function validateForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    let isValid = true;
    let errorMsg = '';

    if (name === '') {
        errorMsg += 'Name is required.\n';
        isValid = false;
    }
    if (email === '') {
        errorMsg += 'Email is required.\n';
        isValid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
        errorMsg += 'Email format is invalid.\n';
        isValid = false;
    }
    if (message === '') {
        errorMsg += 'Message is required.\n';
        isValid = false;
    }

    if (!isValid) {
        alert(errorMsg);
    }

    return isValid;
}

// Example usage: <form onsubmit="return validateForm()">