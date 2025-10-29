document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('quizForm');
    const dialog = document.getElementById('resultDialog');
    const resultMessage = document.getElementById('resultMessage');
    const closeDialogButton = document.getElementById('closeDialog');

    // 1. จัดการเมื่อมีการส่งฟอร์ม
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // ป้องกันการโหลดหน้าใหม่

        // ตรวจสอบว่าเลือกคำตอบครบทุกข้อหรือไม่
        const q1 = document.getElementById('q1').value;
        const q2 = document.getElementById('q2').value;
        const q3 = document.getElementById('q3').value;
        const q4 = document.getElementById('q4').value;
        const q5 = document.getElementById('q5').value;
        const q6 = document.getElementById('q6').value;


        if (q1 === "" || q2 === "" || q3 === ""|| q4 === ""|| q5 === ""|| q6 === "") {
            alert("กรุณาเลือกคำตอบให้ครบทุกข้อก่อน");
            return;
        }

        // 2. คำนวณผลลัพธ์
        let csScore = 0;
        let itScore = 0;

        // ให้คะแนนตามคำตอบ
        // Q1: เพศ (CS: +1, IT: 0)
        if (q1 === 'cs') {
            csScore++;
        } else if (q1 === 'it') {
            itScore++;
        }

        // Q2: C# (CS: 0, IT: +1)
        if (q2 === 'it') {
            itScore++;
        } else if (q2 === 'cs') {
            csScore++; // แม้จะตอบน้อย ก็เพิ่มคะแนน cs เพื่อให้มีผล
        }

        // Q3: java (CS: +1, IT: 0)
        if (q3 === 'cs') {
            csScore++;
        } else if (q3 === 'it') {
            itScore++;
        }

        //Q4: ค.สำคัญ (CS: +1, IT: 0)
        if (q4 === 'cs') {
            csScore++;
        } else if (q4 === 'it') {
            itScore++;
        }

        // Q5: ค.แตกต่าง (CS: 0, IT: +1)
        if (q5 === 'it') {
            itScore++;
        } else if (q5 === 'cs') {
            csScore++; // แม้จะตอบน้อย ก็เพิ่มคะแนน cs เพื่อให้มีผล
        }

        // Q6: อาชีพ (CS: 0, IT: +1)
        if (q6 === 'it') {
            itScore++;
        } else if (q6 === 'cs') {
            csScore++; // แม้จะตอบน้อย ก็เพิ่มคะแนน cs เพื่อให้มีผล
        }
        
        
        // **ปรับเกณฑ์ให้ละเอียดขึ้น**
        // สมมติว่า CS คือการเขียนโปรแกรม (q1=cs) + ทฤษฎี (q3=cs)
        // IT คือการจัดการเครือข่าย (q2=it)
        // ให้คำตอบ "มาก" (cs, it) เป็น +1 คะแนน และ "น้อย/ไม่เชิง" (it, cs) เป็น 0 คะแนนสำหรับการคำนวณที่เรียบง่าย

        csScore = 0;
        itScore = 0;

        // เกณฑ์การให้คะแนน: 
        // Q1 (เพศ): cs=1, it=0
        if (q1 === 'cs') { csScore++; }
        // Q2 (c#): it=1, cs=0
        if (q2 === 'it') { itScore++; }
        // Q3 (java): cs=1, it=0
        if (q3 === 'cs') { csScore++; }
         // Q4 (java): cs=1, it=0
        if (q4 === 'cs') { csScore++; }
         // Q5 (java): it=1, cs=0
        if (q5 === 'cs') { csScore++; }
         // Q6 (java): it=1, cs=0
        if (q6 === 'cs') { csScore++; }

        
        let result = '';
        
        if (csScore > itScore) {
            result = 'CS (วิทยาการคอมพิวเตอร์)';
            resultMessage.innerHTML = `คุณมีแนวโน้มที่จะเหมาะกับหลักสูตร <strong>${result}</strong> <br><br> เนื่องจากคุณมีความสนใจในการเขียนโปรแกรมและทฤษฎีการคำนวณสูง`;
        } else if (itScore > csScore) {
            result = 'IT (เทคโนโลยีสารสนเทศ)';
            resultMessage.innerHTML = `คุณมีแนวโน้มที่จะเหมาะกับหลักสูตร <strong>${result}</strong> <br><br> เนื่องจากคุณมีความสนใจในการจัดการระบบและการประยุกต์ใช้เทคโนโลยีมากกว่า`;
        } else {
            result = 'ทั้ง CS และ IT';
            resultMessage.innerHTML = `คุณมีแนวโน้มที่จะสนใจ <strong>${result}</strong> เท่า ๆ กัน <br><br> ซึ่งบ่งชี้ว่าคุณมีทักษะพื้นฐานที่ดีทั้งสองด้าน แนะนำให้ศึกษาข้อมูลของทั้งสองหลักสูตรเพิ่มเติม`;
        }


        // 3. แสดงผลลัพธ์ในป๊อปอัพ
        dialog.showModal(); // ใช้ showModal() เพื่อให้เป็นป๊อปอัพแบบ Modal (บังหน้าจอหลัก)
    });

    // 4. จัดการปุ่มปิดป๊อปอัพ
    closeDialogButton.addEventListener('click', () => {
        dialog.close();
    });
});

// โค้ดในหน้า questionnaire.html (script.js) ต้องมีส่วนนี้
function saveResultToHistory(result) {
    const userEmail = localStorage.getItem("email");
    const newEntry = {
        email: userEmail,
        result: result, 
        date: new Date().toISOString() // บันทึกในรูปแบบที่สามารถระบุเพื่อลบได้
    };
    const historyDataString = localStorage.getItem('quiz_history');
    let allHistory = historyDataString ? JSON.parse(historyDataString) : [];
    allHistory.push(newEntry);
    localStorage.setItem('quiz_history', JSON.stringify(allHistory));
}

