export default {
  user: {
    account: {
      title: 'Manajemen Akun',
      editTips: 'Setelah berhasil diubah, Anda dapat masuk menggunakan nomor ponsel baru',
      loginOff: 'Nonaktifkan Akun'
    },
    editAccount: {
      title: 'Ubah Nomor Ponsel',
      message: {
        loading: 'Sedang diubah...',
        success: 'Berhasil diubah'
      },
      phoneNumber: {
        title: 'Nomor Ponsel Saat Ini',
        placeholder: 'Masukkan kata sandi masuk'
      },
      password: {
        message: 'Kata sandi masuk tidak boleh kosong',
        placeholder: 'Masukkan kata sandi masuk'
      },
      userName: {
        message: 'Nomor ponsel baru tidak boleh kosong',
        messageErr: 'Nomor ponsel baru tidak boleh kosong',
        placeholder: 'Masukkan nomor ponsel baru'
      },
      verifCode: {
        message: 'Kode verifikasi SMS tidak boleh kosong',
        getCode: 'Dapatkan Kode Verifikasi',
        count: 'Second retry',
        placeholder: 'Masukkan kode verifikasi SMS'
      }
    },
    logoff: {
      title: 'Nonaktifkan Akun',
      message: {
        loading: 'Sedang dinonaktifkan...',
        success: 'Berhasil dinonaktifkan',
        title: 'Yakin ingin menonaktifkan akun?'
      },
      content: {
        title: `Perhatian saat menonaktifkan akun:
• Penghapusan Data: Setelah dinonaktifkan, semua informasi akun, data klien, dan riwayat akan dihapus secara permanen dan tidak dapat dipulihkan. Pastikan telah membuat cadangan sebelumnya.
• Penghentian Layanan: Akses ke sistem akan langsung ditutup, termasuk aplikasi mobile, API, dan fungsi integrasi pihak ketiga.
• Biaya dan Hak Istimewa: Saldo akun, layanan atau hak istimewa yang belum digunakan akan secara otomatis hangus dan tidak dapat dikembalikan (kecuali jika ada kesepakatan khusus).
• Dampak Selanjutnya: Jika ingin menggunakan kembali, Anda harus mendaftar ulang dan mengkonfigurasi data.`,
        tips: 'Setelah dinonaktifkan, semua data akun akan dihapus secara permanen dan tidak dapat dipulihkan. Harap pertimbangkan dengan seksama.'
      }
    },
    changeCompany: {
      title: 'Ganti Perusahaan',
      selectCompany: 'Silakan pilih perusahaan',
      error: 'Perusahaan saat ini bukan penyewa platform, silakan hubungi administrator platform!',
      error1:
        'Perusahaan saat ini telah dinonaktifkan, untuk sementara tidak dapat masuk! Silakan hubungi administrator platform!',
      error2: 'Gagal masuk, Anda belum memiliki izin untuk aplikasi ini, silakan hubungi administrator perusahaan Anda!'
    },
    appUpdate: {
      title: 'Pembaruan Versi',
      item: {
        title: 'Manajemen CRM',
        newTitle: 'Versi Terbaru:',
        currentTitle: 'Versi Saat Ini:'
      },
      versionNewTitle: 'Konten pembaruan versi terbaru:',
      versionTitle: 'Sudah menggunakan versi terbaru',
      downTitle: 'Unduh dan instal versi terbaru',
      permission: {
        title: 'Diperlukan izin penyimpanan file untuk mengunduh file',
        content: 'Silakan pergi ke pengaturan untuk mengaktifkan izin penyimpanan file'
      },
      down: {
        err: 'Alamat unduhan tidak ada',
        err1: 'Silakan hubungi layanan pelanggan untuk mengunduh',
        update: 'Pembaruan',
        loading: 'Sedang diunduh...'
      }
    },
    agreement: {
      server: 'Perjanjian Pengguna',
      privacy: 'Kebijakan Privasi',
      des: 'Aplikasi ini menghormati dan melindungi hak privasi pribadi semua pengguna. Untuk memberikan layanan yang lebih akurat dan personal kepada Anda, aplikasi ini akan menggunakan dan mengungkapkan informasi pribadi Anda sesuai dengan ketentuan Kebijakan Privasi. Anda dapat membaca',
      and: 'dan',
      message: {
        agree: 'Setuju',
        disAgree: 'Tidak Setuju'
      }
    }
  },
  login: {
    noLogin: 'Akun belum masuk. Silakan masuk.',
    tokenExpired: 'Sesi masuk telah berakhir. Silakan masuk kembali.',
    confirm: 'Masuk', // 更简洁的按钮文本
    cancel: 'Batal',
    tip: 'Peringatan', // 或 "Pesan"（根据上下文调整）
    needLogin: 'Layanan ini memerlukan masuk.' // 更自然的表达
  }
};
