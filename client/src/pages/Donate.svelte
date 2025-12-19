<script>
    // Assume QR code is an image URL or generated
    let cardNumber = '1234 5678 9012 3456';
    let qrUrl = 'path/to/qr.png'; // Or generate
  </script>
  
  <div class="donate">
    <h1>Donate</h1>
    <p>Card: {cardNumber}</p>
    <img src={qrUrl} alt="QR Code" />
  </div>
  
  <style>
    .donate {
      text-align: center;
      padding: 20px;
    }
  </style>