<?php
// contact.php

// Atur header agar browser tahu bahwa responsnya adalah JSON
header('Content-Type: application/json');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // Ambil dan bersihkan data input
    $name = isset($_POST['name']) ? htmlspecialchars(trim($_POST['name'])) : '';
    $email = isset($_POST['email']) ? htmlspecialchars(trim($_POST['email'])) : '';
    $message = isset($_POST['message']) ? htmlspecialchars(trim($_POST['message'])) : '';

    // Validasi dasar
    if (empty($name) || empty($email) || empty($message) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode([
            'success' => false,
            'message' => 'Semua kolom wajib diisi dan format email harus valid.'
        ]);
        exit;
    }

    // --- Bagian Log / Kirim Email ---
    
    // Karena Anda mungkin menjalankan ini secara lokal, kita gunakan LOG FILE.
    // Jika Anda ingin menguji kirim email di server, hapus komentar pada bagian mail() di bawah.

    $file = 'kontak_log.txt';
    $timestamp = date('Y-m-d H:i:s');
    $log_data = "[$timestamp] Nama: $name, Email: $email, Pesan: $message\n";
    
    if (file_put_contents($file, $log_data, FILE_APPEND | LOCK_EX) !== false) {
        echo json_encode([
            'success' => true,
            'message' => 'Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.'
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Gagal menyimpan pesan. Coba lagi nanti.'
        ]);
    }

    /*
    // Contoh Kirim Email (Hanya berfungsi jika server memiliki fungsi mail() yang aktif)
    $to = "your-email@example.com"; 
    $subject = "Pesan Baru dari Markdigi.co: $name";
    $body = "Nama: $name\nEmail: $email\nPesan:\n$message";
    $headers = "From: webmaster@markdigi.co";
    
    if (mail($to, $subject, $body, $headers)) {
        echo json_encode(['success' => true, 'message' => 'Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Gagal mengirim email. Silakan coba kontak via email langsung.']);
    }
    */


} else {
    // Jika diakses selain dengan metode POST
    echo json_encode([
        'success' => false,
        'message' => 'Metode permintaan tidak valid.'
    ]);
}
?>