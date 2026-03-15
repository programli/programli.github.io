// 二维码生成器 - 最终修复版（正确使用 API）

let qrCodeData = null;

console.log('App loaded');

document.addEventListener('DOMContentLoaded', function() {
    const generateBtn = document.getElementById('generate-btn');
    const downloadBtn = document.getElementById('download-btn');
    const qrText = document.getElementById('qr-text');
    const qrSize = document.getElementById('qr-size');
    const resultSection = document.getElementById('result-section');
    const qrcodeDiv = document.getElementById('qrcode');
    
    // 生成二维码
    generateBtn.addEventListener('click', function() {
        let text = qrText.value || '';
        text = text.trim();
        
        console.log('Input:', text);
        
        if (!text) {
            alert('请输入要生成二维码的内容！');
            qrText.focus();
            return;
        }

        const size = parseInt(qrSize.value);
        
        try {
            // 清空之前的二维码
            qrcodeDiv.innerHTML = '';
            
            // 创建空 div，QRCode.js 会自动创建 canvas 或 img
            const qr = new QRCode(qrcodeDiv, {
                text: text,
                width: size,
                height: size,
                colorDark: "#000000",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.L
            });
            
            console.log('QR created');
            
            // 等待渲染
            setTimeout(function() {
                const img = qrcodeDiv.querySelector('img');
                if (img) {
                    qrCodeData = img.src;
                    console.log('Image ready');
                    resultSection.style.display = 'block';
                    resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 500);
            
        } catch (error) {
            console.error('Error:', error);
            // 如果内容太长，建议缩短
            if (error.message.includes('overflow')) {
                alert('内容太长！请缩短输入或只使用英文/数字。\n\n中文建议使用网址缩短服务。');
            } else {
                alert('生成失败：' + error.message);
            }
        }
    });

    // 下载
    downloadBtn.addEventListener('click', function() {
        if (!qrCodeData) {
            alert('请先生成二维码！');
            return;
        }
        const link = document.createElement('a');
        link.download = 'qrcode-' + Date.now() + '.png';
        link.href = qrCodeData;
        link.click();
    });

    // 回车生成
    qrText.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && e.ctrlKey) {
            generateBtn.click();
        }
    });
});
