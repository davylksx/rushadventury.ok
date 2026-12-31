const fs=require('fs');
fs.copyFileSync('node_modules/@fontsource/pixelify-sans/files/pixelify-sans-latin-700-normal.woff2','www/fonte.woff2');
let h=fs.readFileSync('www/index.html','utf8').replace(/<link href="https:\/\/fonts\.googleapis[^>]*>/,"<style>@font-face{font-family:'Pixelify Sans';font-weight:700;src:url(fonte.woff2)}</style>");
fs.writeFileSync('www/index.html',h);
const m='android/app/src/main/AndroidManifest.xml';
if(fs.existsSync(m)){let x=fs.readFileSync(m,'utf8');
if(!x.includes('screenOrientation'))x=x.replace('<activity','<activity android:screenOrientation="sensorLandscape"').replace('<application','<uses-permission android:name="android.permission.VIBRATE" />\n    <application');
fs.writeFileSync(m,x)}
