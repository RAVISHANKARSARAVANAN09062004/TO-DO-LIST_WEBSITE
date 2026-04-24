// Initialize Animations
AOS.init();

// Title interactions preserved from original
window.addEventListener('focus', () => { document.title = "Back to work! 😃"; });
window.addEventListener('blur', () => { document.title = "Don't forget your tasks! 😒"; });

// Set Current Date
document.getElementById('date-display').innerText = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', month: 'long', day: 'numeric' 
});

const input = document.getElementById("input");
const textlist = document.getElementById("text-list");

function addfun() {
    const val = input.value.trim();
    
    if (val === "") {
        // Improved alert
        input.placeholder = "⚠️ Please enter a task!";
        input.style.borderColor = "#ef4444";
        setTimeout(() => {
            input.placeholder = "What needs to be done?";
            input.style.borderColor = "";
        }, 2000);
        return;
    }

    const li = document.createElement("li");
    li.setAttribute('data-aos', 'fade-up');

    // Checkbox logic preserved and optimized
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.onclick = () => li.classList.toggle("checked");

    const textSpan = document.createElement("span");
    textSpan.textContent = val;

    // Delete logic preserved and optimized
    const closeSpan = document.createElement("span");
    closeSpan.innerHTML = "&times;";
    closeSpan.className = "close";
    closeSpan.onclick = () => {
        li.style.opacity = '0';
        li.style.transform = 'translateX(20px)';
        setTimeout(() => li.remove(), 200);
    };

    li.append(checkbox, textSpan, closeSpan);
    textlist.prepend(li);
    
    input.value = "";
}

// Add via Enter Key
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addfun();
});