const fs = require('fs');
const path = require('path');

const files = [
  'src/app/admin/enrollments/page.jsx',
  'src/app/admin/page.jsx',
  'src/app/api/auth/admin-login/route.js',
  'src/app/api/auth/login/route.js',
  'src/app/api/auth/signup/route.js',
  'src/app/api/enroll/route.js'
];

files.forEach(file => {
  const fullPath = path.join(__dirname, file);
  if (fs.existsSync(fullPath)) {
    let content = fs.readFileSync(fullPath, 'utf8');
    
    // Replace import
    content = content.replace(/import\s*{\s*PrismaClient\s*}\s*from\s*['"]@prisma\/client['"];?\n?/, '');
    
    // Replace instantiation
    content = content.replace(/const\s+prisma\s*=\s*new\s+PrismaClient\(\);\n?/, 'import { prisma } from \'@/lib/prisma\';\n');
    
    fs.writeFileSync(fullPath, content);
    console.log(`Updated ${file}`);
  }
});
