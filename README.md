Here you go — *README.md style documentation* for RSTTC Website
# RSTTC Website
### Rangpur Special Teacher Training College - Official Website

A simple, old-style, responsive website built with HTML5, CSS3 and Vanilla JS.  
Design reference: SWID Bangladesh `swid.org.bd`

---

## 1. Project Overview

**Goal**  
Build a lightweight institutional website for RSTTC that is easy to maintain by college staff and works on all devices.

**Key Features**
- Old institutional design with cards and clean layout
- Mobile responsive
- Separate sections for Academics, Admission, Result, Certificate Verification
- No database required for v1.0
- Easy to update with HTML/CSS

**Target Users**  
Students, Teachers, Guardians, Admission Seekers

---

## 2. Tech Stack

| Tech | Purpose |
| --- | --- |
| **HTML5** | Structure |
| **CSS3** | Styling, Responsive Layout |
| **Vanilla JavaScript** | Slider, Menu Toggle |
| **Fonts** | Arial for EN, SolaimanLipi for BN |
| **Hosting** | Any cPanel/FTP Hosting |

No frameworks. No database. No build process required.

---

## 3. Design Guidelines

To keep the "old govt/NGO" look similar to SWID:

| Element | Value |
| --- | --- |
| **Primary Color** | `#0D47A1` - Header, Buttons, Links |
| **Accent Color** | `#B71C1C` - Hover, Important Notice |
| **Background** | `#FFFFFF` and `#F5F5F5` |
| **Card** | `border: 1px solid #ddd; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1)` |
| **Container Width** | `max-width: 1200px` |
| **Body Font Size** | `16px` |

---

## 4. Folder Structure
rsttc-website/
│
├── http://index.html # Homepage
├── http://about.html # About College
├── http://courses.html # Academic Programs
├── http://admission.html # Admission Info + Form
├── http://result.html # Result Check
├── http://certificate.html # Certificate Verification
├── http://routine.html # Class Routine
├── http://notice.html # Notice Board
├── http://activities.html # Gallery + Events
├── http://contact.html # Contact Info + Map
│
├── css/
│ └── http://style.css # Main stylesheet
│
├── js/
│ └── http://script.js # Slider + Basic JS
│
└── images/
├── http://logo.png
├── http://slider1.jpg
└── faculty/

---

## 5. Pages and Sections

### 5.1 index.html - Homepage
1. **Top Bar**: Email, Phone, Social Icons
2. **Header**: Logo + College Name + Main Navigation
3. **Slider**: 3-5 images with caption
4. **Key Persons**: 3 Cards - Principal, Vice Principal, Admin Officer
5. **Courses Offered**: 4 Course boxes with "Details" button
6. **Recent Activities**: Image cards with date and title
7. **Quick Links**: 4 Big Buttons - Admission, Result, Certificate, Calendar
8. **Important Links**: List of external govt links
9. **Map + Address**: Google Map + Contact details
10. **Footer**: Copyright

### 5.2 Other Pages
- **about.html**: About RSTTC, Mission, Vision, Principal Message
- **courses.html**: Full list of courses with duration and eligibility
- **admission.html**: Admission requirements, fees, form download
- **result.html**: Form to check result by Roll/Reg No
- **certificate.html**: Form to verify certificate by Certificate No
- **notice.html**: Date-wise list of notices with PDF download
- **activities.html**: Photo gallery of events
- **contact.html**: Address, email, phone, contact form, map

---

## 6. Demo Content

### Demo Courses
1. **B.Ed Honours** - 4 Years - For HSC Pass
2. **M.Ed** - 1 Year - For B.Ed Graduates
3. **Diploma in Special Education** - 1 Year - For SSC Pass
4. **TTC Certificate Course** - 6 Months - Basic Training

### Demo Quick Links
- Admission Form
- Check Result
- Certificate Verification
- Academic Calendar

### Demo Important Links
- Ministry of Education
- National University
- DSHE
- NTRCA

---

## 7. Key Functionalities

1. **Responsive Navigation**: Desktop menu + Mobile hamburger
2. **Image Slider**: Auto slide 5s + Prev/Next buttons
3. **Result Form**: Input Roll No > Submit
4. **Certificate Verification**: Input Certificate No > Submit
5. **Notice Board**: Downloadable PDF notices
6. **Google Map**: Embedded location

---

## 8. Setup Instructions

1. Download all files and folders
2. Replace `images/logo.png` with RSTTC logo
3. Update text in all `.html` files with real college data
4. Upload entire `rsttc-website` folder to `public_html` via cPanel/FTP
5. Open `https://yourdomain.com` in browser

---

## 9. Content Checklist Needed From College

To launch the site, collect the following:
- [ ] College Logo PNG
- [ ] Principal + Faculty name and photos
- [ ] Official Address, Phone, Email
- [ ] Full Course list with details
- [ ] Admission Notice PDF
- [ ] 5-10 images for Slider and Gallery
- [ ] Google Map link

---

## 10. Future Improvements v2.0
- Add Admin Panel for Notices
- Connect Result and Certificate to a database
- Add Bangla version toggle
- Add News section with categories

---

## License
For internal use by Rangpur Special Teacher Training College - RSTTC

## Contact
For website updates: rsttc-bd@gmail.com
---

