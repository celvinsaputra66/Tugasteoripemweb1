$(document).ready(function() {
    
    // 1. Inisialisasi AOS (Animate On Scroll)
    AOS.init({
        duration: 1000, 
        once: true // Animasi hanya terjadi sekali saat scroll ke elemen
    });

    // 2. Menu Toggle (Responsif)
    $('#menu-toggle').click(function() {
        $('#main-nav').toggleClass('active');
    });
    
    // 3. Smooth Scroll dan Active Nav Link (KODE YANG DIPERBAIKI)
    $('nav a[href^="#"]').on('click', function(event) {
        // Hentikan perilaku default (lompatan tiba-tiba)
        event.preventDefault();
        
        // Ambil ID target (misal: #about)
        var targetId = $(this).attr('href');
        var target = $(targetId); 
        
        // Ambil tinggi header untuk offset (PENTING untuk sticky header)
        var headerHeight = $('header').outerHeight();

        // Cek apakah elemen target ada
        if (target.length) {
            
            // Lakukan animasi scroll ke posisi target dikurangi tinggi header
            $('html, body').animate({
                scrollTop: target.offset().top - headerHeight + 1 
            }, 600, function() {
                 // Opsional: Perbarui URL hash setelah scroll selesai
                 if (history.pushState) {
                     history.pushState(null, null, targetId);
                 } else {
                     location.hash = targetId;
                 }
            });
            
            // Tutup menu di mobile setelah klik
            $('#main-nav').removeClass('active');
        }
    });

    // 4. Tab Layanan Interaktif (FadeIn/FadeOut)
    $('.tab-button').on('click', function() {
        var targetTab = $(this).data('tab');

        // Update tombol
        $('.tab-button').removeClass('active');
        $(this).addClass('active');
        
        // Tampilkan/sembunyikan konten dengan animasi fade
        $('.tab-content.active').fadeOut(300, function() {
            $(this).removeClass('active');
            $('#' + targetTab).fadeIn(300).addClass('active');
        });
    });
    
    // 5. Form Submission (AJAX - Memberi feedback tanpa reload)
    $('#contact-form').on('submit', function(e) {
        e.preventDefault(); 
        var form = $(this);
        var url = form.attr('action');
        var messageElement = $('#form-message');
        messageElement.text('Mengirim pesan...').css('color', '#42a5f5');

        $.ajax({
            type: "POST",
            url: url,
            data: form.serialize(),
            dataType: 'json',
            success: function(response)
            {
                if(response.success) {
                    messageElement.text(response.message).css('color', '#8aff8a');
                    form[0].reset();
                } else {
                    messageElement.text(response.message).css('color', '#ff8a8a');
                }
            },
            error: function() {
                messageElement.text('Terjadi kesalahan koneksi. Coba lagi.').css('color', '#ff8a8a');
            }
        });
    });
});