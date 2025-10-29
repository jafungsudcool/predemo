const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3000; 

// =========================================================
// การตั้งค่า: CORS
// =========================================================
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*'); 
    res.setHeader('Access-Control-Allow-Methods', 'POST'); // จำกัดแค่ POST
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

// =========================================================
// การตั้งค่า: Multer (สำหรับจัดการการอัปโหลดไฟล์)
// =========================================================

// สร้างโฟลเดอร์ที่จะเก็บไฟล์อัปโหลด
const UPLOAD_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) {
    // ใช้ try...catch เพื่อจับข้อผิดพลาดเรื่องสิทธิ์ในการสร้างโฟลเดอร์
    try {
        fs.mkdirSync(UPLOAD_DIR);
        console.log(`[Diagnostic] 📂 โฟลเดอร์ 'uploads' ถูกสร้างสำเร็จที่: ${UPLOAD_DIR}`);
    } catch (e) {
        console.error(`[CRITICAL ERROR] ❌ ไม่สามารถสร้างโฟลเดอร์ 'uploads' ได้: ${e.message}`);
        console.error("กรุณาตรวจสอบสิทธิ์ในการเขียนไฟล์ (Write Permission) หรือลองรันด้วย sudo");
        // อาจทำให้เซิร์ฟเวอร์ทำงานต่อไม่ได้ แต่จะแจ้งเตือนให้ชัดเจน
    }
} else {
    console.log(`[Diagnostic] 📂 โฟลเดอร์ 'uploads' มีอยู่แล้วที่: ${UPLOAD_DIR}`);
}

// กำหนดวิธีการจัดเก็บไฟล์
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // ตำแหน่งที่ Multer จะพยายามบันทึกไฟล์
        cb(null, UPLOAD_DIR); 
    },
    filename: (req, file, cb) => {
        const newFileName = Date.now() + '-' + file.originalname.replace(/\s/g, '_');
        cb(null, newFileName);
    }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 10 * 1024 * 1024 } 
}).single('trainingData'); // <-- ต้องตรงกับ name="trainingData" ใน HTML

// =========================================================
// Endpoint: รับข้อมูลการอัปเดตโมเดล
// =========================================================

app.post('/api/upload-training-data', (req, res) => {
    
    // [Log 1] ตรวจสอบว่ารับ Request ได้หรือไม่
    console.log("\n=======================================================");
    console.log("[Log 1] ➡️ รับ POST Request จาก Front-end แล้ว");

    upload(req, res, async (err) => {
        // [Log 2] ตรวจสอบว่า Multer มีข้อผิดพลาดภายในหรือไม่
        if (err instanceof multer.MulterError) {
            console.error(`[Log 2] ❌ Multer Error (Client Side): ${err.message}`);
            return res.status(400).json({ success: false, message: `ข้อผิดพลาดในการอัปโหลด: ${err.message}` });
        } else if (err) {
            console.error(`[Log 2] ❌ Unknown Error (Server Side): ${err.message}`);
            return res.status(500).json({ success: false, message: "เกิดข้อผิดพลาดของ Server" });
        }

        // [Log 3] ตรวจสอบสถานะไฟล์และฟอร์ม
        console.log("[Log 3] Multer Processed. ตรวจสอบสถานะไฟล์:");
        console.log(`  - req.file is: ${req.file ? "🟢 PRESENT" : "🔴 UNDEFINED"}`);
        console.log(`  - req.body keys: ${Object.keys(req.body).join(', ')}`);


        // ตรวจสอบว่ามีไฟล์อัปโหลดหรือไม่
        if (!req.file) {
             // หากไม่พบไฟล์ จะแสดงข้อมูล Form Data เพื่อช่วยตรวจสอบชื่อฟิลด์
            console.error("  [ERROR] ไม่พบไฟล์! (สาเหตุ: ชื่อฟิลด์ไม่ตรง หรือไม่ได้เลือกไฟล์)");
            return res.status(400).json({ 
                success: false, 
                message: "กรุณาเลือกไฟล์ Training Data หรือตรวจสอบชื่อฟิลด์ใน HTML (ต้องเป็น trainingData)" 
            });
        }
        
        // --- 1. ข้อมูลที่ส่งมาพร้อมกับไฟล์ (Model Settings) ---
        const selectedModel = req.body.model; 
        const selectedFactors = req.body.factors; 

        // --- 2. ข้อมูลไฟล์ที่อัปโหลด ---
        const filePath = req.file.path;        
        const originalName = req.file.originalname;
        const savedFileName = req.file.filename;

        // --- 3. การดำเนินการหลังการอัปโหลด (สำเร็จ) ---
        console.log("-------------------------------------------------------");
        console.log(`✅ ไฟล์ถูกบันทึกสำเร็จ: ${savedFileName}`);
        console.log(`🛠️ โมเดลที่เลือก: ${selectedModel}`);
        console.log(`📊 ปัจจัยที่ใช้: ${selectedFactors}`);
        console.log(`📁 ถูกบันทึกไว้ที่: ${filePath}`);
        console.log("=======================================================");

        // ตอบกลับไปยัง Front-end ว่าสำเร็จ
        res.status(200).json({ 
            success: true, 
            message: "ไฟล์และข้อมูลถูกส่งไปยังเซิร์ฟเวอร์สำเร็จ",
            file: {
                name: savedFileName,
                path: filePath
            }
        });
    });
});


// เริ่มต้นเซิร์ฟเวอร์
app.listen(port, () => {
    console.log(`Server กำลังทำงานที่ http://localhost:${port}`);
    console.log("พร้อมรับการร้องขอที่ POST /api/upload-training-data");
    console.log("=======================================================");
});
