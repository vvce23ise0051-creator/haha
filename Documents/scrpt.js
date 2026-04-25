// Store user data
let userData = {
    username: '',
    age: 0,
    trimester: 0,
    lastNotification: new Date()
};

// Login form handler
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        userData.username = document.getElementById('username').value;
        localStorage.setItem('userData', JSON.stringify(userData));
        window.location.href = 'profile.html';
    });
}

// Profile form handler
if (document.getElementById('profileForm')) {
    document.getElementById('profileForm').addEventListener('submit', (e) => {
        e.preventDefault();
        userData = JSON.parse(localStorage.getItem('userData') || '{}');
        userData.age = document.getElementById('age').value;
        userData.trimester = document.getElementById('trimester').value;
        localStorage.setItem('userData', JSON.stringify(userData));
        window.location.href = 'trimester-info.html';
    });
}

// Trimester information
const trimesterInfo = {
    1: {
        developmentMilestones: [
            "<p>Weeks 1-4: After fertilization, the zygote implants in the uterine wall and develops into a blastocyst, which later becomes an embryo.</p>",
            "<p>Weeks 5-8: The embryo's major organs start to form, including the brain, heart, and spinal cord. The heart begins beating around the sixth week.</p>",
            "<p>Weeks 9-12: The embryo is now considered a fetus. Fingers, toes, and facial features develop. By the end of the 12th week, the fetus is about 2-3 inches long.</p>"
        ],
        symptoms: [
            "<p>Fatigue: The weight of the growing baby can lead to increased tiredness and difficulty sleeping, especially due to discomfort or frequent trips to the bathroom.</p>",
            "<p>Back Pain: As the baby grows, back strain may occur.</p>",
            "<p>Frequent Urination: Pressure on the bladder increases as the uterus expands.</p>"
        ],
        parentalCare: [
            "<p>First prenatal visit: This typically occurs between weeks 6-8. Blood tests, urine tests, and a pelvic exam are performed.</p>",
            "<p>Avoid harmful substances: Smoking, alcohol, and certain medications should be avoided.</p>"
        ],
        healthConcerns: [
            "<p>Miscarriage: The first trimester carries the highest risk for miscarriage, which typically happens before the 12th week.</p>",
            "<p>Spotting and cramping: Light spotting may be normal, but heavy bleeding should be reported.</p>"
        ],
        lifestyleAdjustments: [
            "<p>Rest and listen to your body, especially if you're feeling fatigued.</p>",
            "<p>Hydration is crucial.</p>",
            "<p>Exercise: Light exercise like walking or prenatal yoga is encouraged.</p>"
        ]
    },
    2: {
        developmentMilestones: [
            'Regular moderate exercise',
            'Eat small, frequent meals',
            'Start pregnancy exercises'
        ],
        symptoms: [
            'Avoid heavy lifting',
            'Don\'t skip meals',
            'Avoid hot tubs and saunas'
        ],
        parentalCare: [
            'Calcium: 1000mg daily',
            'Vitamin D: 600-800 IU daily',
            'Omega-3 fatty acids'
        ]
        
    },
    3: {
        dos: [
            'Monitor baby movements',
            'Practice breathing exercises',
            'Prepare for labor'
        ],
        donts: [
            'Avoid lying flat on back',
            'Don\'t travel far',
            'Avoid strenuous activities'
        ],
        nutrition: [
            'Extra protein intake',
            'Increase fiber intake',
            'Stay well hydrated'
        ]
    }
};

// Display trimester information
if (document.getElementById('trimesterContent')) {
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    const trimester = userData.trimester;
    const info = trimesterInfo[trimester];
    
    if (info) {
        const content = `
            <div class="info-card">
                <h3>Do's</h3>
                <ul>${info.developmentMilestones ? info.developmentMilestones.map(item => `<li>${item}</li>`).join('') : ''}</ul>
            </div>
            <div class="info-card">
                <h3>Don'ts</h3>
                <ul>${info.symptoms ? info.symptoms.map(item => `<li>${item}</li>`).join('') : ''}</ul>
            </div>
            <div class="info-card">
                <h3>Nutrition Guidelines</h3>
                <ul>${info.parentalCare ? info.parentalCare.map(item => `<li>${item}</li>`).join('') : ''}</ul>
            </div>
            </div>
            <div class="info-card">
                <h3>Nutrition Guidelines</h3>
                <ul>${info.healthConcerns ? info.healthConcerns.map(item => `<li>${item}</li>`).join('') : ''}</ul>
            </div>
            </div>
            <div class="info-card">
                <h3>Nutrition Guidelines</h3>
                <ul>${info.lifestyleAdjustments ? info.lifestyleAdjustments.map(item => `<li>${item}</li>`).join('') : ''}</ul>
            </div>
            <div class="notification">
                <p>Weekly Reminder: Remember to schedule your next checkup!</p>
            </div>
        `;
        document.getElementById('trimesterContent').innerHTML = content;
    }
}

// Weekly notification check
setInterval(() => {
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    const lastNotification = new Date(userData.lastNotification);
    const now = new Date();
    
    if (now - lastNotification >= 7 * 24 * 60 * 60 * 1000) {
        alert('Weekly Reminder: Time for your pregnancy checkup!');
        userData.lastNotification = now;
        localStorage.setItem('userData', JSON.stringify(userData));
    }
}, 3600000); // Check every hour
