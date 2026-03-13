import glob, re
import sys

nav_template = '''                <ul class="nav-list">
                    <li><a href="about.html" class="nav-link{0}">소개</a></li>
                    <li><a href="treatment-pain.html" class="nav-link{1}">통증·재활</a></li>
                    <li><a href="treatment-beauty.html" class="nav-link{2}">미용진료</a></li>
                    <li><a href="treatment-diet.html" class="nav-link{3}">다이어트·여성</a></li>
                    <li><a href="treatment-medicine.html" class="nav-link{4}">내과·보약</a></li>
                    <li><a href="philosophy.html" class="nav-link{5}">철학</a></li>
                    <li><a href="reviews.html" class="nav-link{6}">후기</a></li>
                    <li><a href="reservation.html" class="nav-link{7}">예약·오시는길</a></li>
                </ul>'''

pages = ['about.html', 'treatment-pain.html', 'treatment-beauty.html', 'treatment-diet.html', 'treatment-medicine.html', 'philosophy.html', 'reviews.html', 'reservation.html']

for filename in glob.glob('*.html'):
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
    
    match = re.search(r'<ul class="nav-list">.*?</ul>', content, re.DOTALL)
    if not match:
        continue
        
    classes = [' active' if page == filename else '' for page in pages]
    new_nav = nav_template.format(*classes)
    
    new_content = content[:match.start()] + new_nav + content[match.end():]
    
    with open(filename, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f'Updated {filename}')
