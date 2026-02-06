<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Train Seat QR Code Generator</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"></script>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            background-color: #f4f7fa;
            margin: 0;
            padding: 20px;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background-color: white;
            border-radius: 10px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            padding: 30px;
        }
        h1 {
            color: #2b3b8c;
            text-align: center;
            margin-bottom: 30px;
        }
        .form-group {
            margin-bottom: 20px;
        }
        label {
            display: block;
            margin-bottom: 5px;
            font-weight: bold;
            color: #333;
        }
        input, select {
            width: 100%;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 5px;
            box-sizing: border-box;
        }
        button {
            background-color: #2b3b8c;
            color: white;
            border: none;
            padding: 12px 20px;
            border-radius: 5px;
            cursor: pointer;
            width: 100%;
            font-size: 16px;
            transition: background-color 0.3s;
        }
        button:hover {
            background-color: #1d2969;
        }
        .qr-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            gap: 20px;
            margin-top: 30px;
        }
        .qr-item {
            text-align: center;
            background-color: white;
            padding: 15px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        .qr-code {
            margin-bottom: 10px;
        }
        .qr-label {
            font-size: 14px;
            color: #555;
        }
        .print-btn {
            background-color: #4CAF50;
            margin-top: 20px;
        }
        .print-btn:hover {
            background-color: #3e8e41;
        }
        @media print {
            .no-print {
                display: none;
            }
            .container {
                box-shadow: none;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Train Seat QR Code Generator</h1>
        
        <div class="no-print">
            <div class="form-group">
                <label for="trainNumber">Train Number</label>
                <input type="text" id="trainNumber" placeholder="e.g. 12345">
            </div>
            
            <div class="form-group">
                <label for="coachId">Coach ID</label>
                <input type="text" id="coachId" placeholder="e.g. A1, S3, etc.">
            </div>
            
            <div class="form-group">
                <label for="startSeat">Start Seat Number</label>
                <input type="number" id="startSeat" min="1" value="1">
            </div>
            
            <div class="form-group">
                <label for="endSeat">End Seat Number</label>
                <input type="number" id="endSeat" min="1" value="72">
            </div>
            
            <button id="generateBtn">Generate QR Codes</button>
        </div>
        
        <div id="qrCodesGrid" class="qr-grid"></div>
        
        <div class="no-print" id="printBtnContainer" style="display: none;">
            <button class="print-btn" id="printBtn">Print QR Codes</button>
        </div>
    </div>

    <script>
        document.addEventListener('DOMContentLoaded', function() {
            const generateBtn = document.getElementById('generateBtn');
            const printBtn = document.getElementById('printBtn');
            const qrCodesGrid = document.getElementById('qrCodesGrid');
            const printBtnContainer = document.getElementById('printBtnContainer');
            
            generateBtn.addEventListener('click', generateQRCodes);
            printBtn.addEventListener('click', function() {
                window.print();
            });
            
            function generateQRCodes() {
                const trainNumber = document.getElementById('trainNumber').value.trim();
                const coachId = document.getElementById('coachId').value.trim();
                const startSeat = parseInt(document.getElementById('startSeat').value);
                const endSeat = parseInt(document.getElementById('endSeat').value);
                
                // Validation
                if (!trainNumber || !coachId || isNaN(startSeat) || isNaN(endSeat) || startSeat > endSeat) {
                    alert('Please enter valid information.');
                    return;
                }
                
                // Clear previous QR codes
                qrCodesGrid.innerHTML = '';
                
                // Generate QR codes for each seat
                for (let seatNum = startSeat; seatNum <= endSeat; seatNum++) {
                    const qrData = `https://train-food.example.com/order.html?train=${trainNumber}&coach=${coachId}&seat=${seatNum}`;
                    
                    // Create a container for each QR code
                    const qrItem = document.createElement('div');
                    qrItem.classList.add('qr-item');
                    
                    // Generate QR code
                    const qrCodeDiv = document.createElement('div');
                    qrCodeDiv.classList.add('qr-code');
                    
                    const qrCode = qrcode(0, 'L');
                    qrCode.addData(qrData);
                    qrCode.make();
                    qrCodeDiv.innerHTML = qrCode.createImgTag(3, 10);
                    
                    // Create label with seat info
                    const qrLabel = document.createElement('div');
                    qrLabel.classList.add('qr-label');
                    qrLabel.textContent = `${coachId}-${seatNum}`;
                    
                    // Append to the item and grid
                    qrItem.appendChild(qrCodeDiv);
                    qrItem.appendChild(qrLabel);
                    qrCodesGrid.appendChild(qrItem);
                }
                
                // Show print button
                printBtnContainer.style.display = 'block';
            }
        });
    </script>
</body>
</html>