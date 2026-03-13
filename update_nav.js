const fs = require('fs');
const path = require('path');

const navTemplate = `                <ul class="nav-list">
                    <li><a href="about.html" class="nav-link{0}">단아연 소개</a></li>
                    <li><a href="treatment-pain.html" class="nav-link{1}">통증·재활</a></li>
                    <li><a href="treatment-beauty.html" class="nav-link{2}">미용진료</a></li>
                    <li><a href="treatment-diet.html" class="nav-link{3}">여성·다이어트</a></li>
                    <li><a href="treatment-medicine.html" class="nav-link{4}">보약·소아</a></li>
                    <li><a href="philosophy.html" class="nav-link{5}">웰니스 철학</a></li>
                    <li><a href="reviews.html" class="nav-link{6}">생생 후기</a></li>
                    <li><a href="reservation.html" class="nav-link{7}">예약/위치</a></li>
                </ul>`;

const pages = ['about.html', 'treatment-pain.html', 'treatment-beauty.html', 'treatment-diet.html', 'treatment-medicine.html', 'philosophy.html', 'reviews.html', 'reservation.html'];

const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    const regex = /<ul class="nav-list">[\s\S]*?<\/ul>/;
    
    if (regex.test(content)) {
        let classes = pages.map(p => p === file ? ' active' : '');
        let newNav = navTemplate;
        classes.forEach((c, i) => {
            newNav = newNav.replace(`{${i}}`, c);
        });
        
        content = content.replace(regex, newNav);
        fs.writeFileSync(file, content, 'utf8');
        console.log('Updated ' + file);
    }
});
