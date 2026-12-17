# ប្រព័ន្ធលើកទឹកចិត្ត ស.ត.ម. — ១៨ វិស័យអាទិភាព (អ.ស.ត.ម. / SME CU)

គេហទំព័រ Web App (PWA) សម្រាប់បង្ហោះជាសាធារណៈលើ **GitHub Pages** ដើម្បីឱ្យអ្នកប្រើប្រាស់ទូទៅអាចចុច Link ឬស្កេន **QR Code** ចូលមើលបាន ២៤/៧ លើទូរស័ព្ទ និងកុំព្យូទ័រ។

## របៀបបង្ហោះលើ GitHub Pages (២ វិធីងាយៗ)

### វិធីទី ១៖ Upload ផ្ទាល់លើគេហទំព័រ GitHub (មិនចាំបាច់ប្រើ Command)
1. ចូលទៅ https://github.com/new ហើយបង្កើត Repository ថ្មី (ឧ. ឈ្មោះ `sme-incentives`) រួចជ្រើសរើស **Public** → ចុច **Create repository**។
2. ចុចលើតំណភ្ជាប់ **uploading an existing file**។
3. អូសឯកសារទាំងអស់ក្នុង Folder នេះ (`index.html`, `manifest.json`, `.nojekyll`, `styles.css`, `app.js`, `data.js`, `bg-angkor.svg`, `bg-angkor-dark.svg`, និង Folder `icons/`) ចូល → ចុច **Commit changes**។
4. ចូលទៅ **Settings → Pages** → ត្រង់ **Branch** ជ្រើសរើស **`main`** + **`/ (root)`** → ចុច **Save**។
5. រង់ចាំ ១–២ នាទី អ្នកនឹងទទួលបាន Public HTTPS Link៖
   `https://<username>.github.io/sme-incentives/`
   ដែលអាចផ្ញើចែករំលែក ឬយកទៅបង្កើតជា **QR Code** បានភ្លាមៗ!

### វិធីទី ២៖ Push តាម Git Command
```bash
git remote add origin https://github.com/<username>/sme-incentives.git
git branch -M main
git push -u origin main
```
