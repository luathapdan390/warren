<script>
    let valueChart; // Khai báo biến biểu đồ ở phạm vi toàn cục

    // 1. Hàm Khởi tạo Biểu đồ
    function initializeChart() {
        const ctx = document.getElementById('valueChart').getContext('2d');
        valueChart = new Chart(ctx, {
            type: 'bar', // Loại biểu đồ cột
            data: {
                labels: ['Chất lượng Công ty (CQ)', 'Tiềm năng Tăng trưởng (GP)', 'Hệ số Định giá (VF)'],
                datasets: [{
                    label: 'Ảnh hưởng đến Giá trị Đầu tư',
                    data: [0, 0, 0], // Dữ liệu sẽ được cập nhật
                    backgroundColor: [
                        'rgba(76, 175, 80, 0.6)', // Xanh lá cho CQ (Tích cực)
                        'rgba(255, 193, 7, 0.6)',  // Vàng cho GP (Tăng trưởng)
                        'rgba(244, 67, 54, 0.6)'   // Đỏ cho VF (Tiêu cực/Giảm)
                    ],
                    borderColor: [
                        'rgba(76, 175, 80, 1)',
                        'rgba(255, 193, 7, 1)',
                        'rgba(244, 67, 54, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Giá trị'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    // 2. Hàm Cập nhật Biểu đồ
    function updateChart(cq, gp, vf, result) {
        if (valueChart) {
            // Biểu đồ sẽ hiển thị: 
            // - CQ * 0.5 (Tầm quan trọng)
            // - GP * 10 (Để có thể so sánh trên cùng thang đo)
            // - 10 / VF (Ảnh hưởng nghịch đảo)

            valueChart.data.datasets[0].data = [
                cq * 0.5,
                gp * 10,
                10 / vf
            ];
            
            // Đặt tiêu đề biểu đồ là Giá trị Đầu tư Tiềm năng
            valueChart.options.plugins.title = {
                display: true,
                text: `Giá trị Đầu tư Tiềm năng Tổng: ${result.toFixed(3)}`,
                font: { size: 16 }
            };

            valueChart.update();
        }
    }

    // 3. Hàm Tính toán và Tổng hợp
    function calculateValue() {
        const cq = parseFloat(document.getElementById('cq').value) || 0;
        const gp = parseFloat(document.getElementById('gp').value) || 0;
        const vf = parseFloat(document.getElementById('vf').value) || 1; 

        let result = 0;
        if (vf !== 0) {
            result = (cq * gp) / vf;
        }

        // Hiển thị kết quả & Gợi ý
        const resultElement = document.getElementById('result');
        const adviceNote = document.getElementById('advice-note');
        
        resultElement.textContent = result.toFixed(3);

        if (result > 2.5) {
            adviceNote.textContent = "Potentital Rất Cao! Công ty Tốt, Giá Tốt.";
            adviceNote.style.backgroundColor = '#4CAF50';
        } else if (result > 1) {
            adviceNote.textContent = "Potentital Tốt. Cân nhắc Kỹ hơn về Định giá.";
            adviceNote.style.backgroundColor = '#FFC107';
        } else {
            adviceNote.textContent = "Potentital Thấp. Xem xét lại Chất lượng hoặc Giá mua.";
            adviceNote.style.backgroundColor = '#F44336';
        }

        // Cập nhật biểu đồ ngay sau khi tính toán
        updateChart(cq, gp, vf, result); 
    }

    // 4. Khởi tạo khi tải trang
    document.addEventListener('DOMContentLoaded', () => {
        initializeChart();
        calculateValue(); // Tính toán và vẽ biểu đồ ban đầu
        
        // JavaScript cho hiệu ứng lật Flashcard (giữ nguyên)
        document.querySelectorAll('.flashcard').forEach(card => {
            card.addEventListener('click', () => {
                card.classList.toggle('flipped');
            });
        });
    });
</script>