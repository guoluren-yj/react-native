export default {
  home: {
    title: 'Beranda',
    filter: {
      title: 'Penyaringan Data',
      all: 'Semua',
      select: 'Silakan pilih',
      taskStatus: {
        title: 'Penyaringan Status Jadwal'
      },
      userType: {
        title: 'Penyaringan Penanggung Jawab Jadwal',
        enum: {
          self: 'Milik sendiri',
          under: 'Milik bawahan'
        }
      },
      searchUserIds: {
        title: 'Personel Tertentu'
      },
      groupCodes: {
        title: 'Departemen Tertentu'
      }
    },
    list: {
      filter: 'Saring',
      calendarTask: 'Kalender Tugas',
      week: {
        day: 'Ming',
        one: 'Sen',
        two: 'Sel',
        three: 'Rab',
        four: 'Kam',
        five: 'Jum',
        six: 'Sab'
      },
      addModal: {
        addClue: 'Tambahkan Petunjuk',
        addClient: 'Tambahkan Klien',
        addTaskClue: 'Tugas Petunjuk',
        addTaskClient: 'Tugas Klien',
        followClue: 'Ikuti Petunjuk',
        followClient: 'Ikuti Klien',
        add: 'Tambah'
      },
      year: 'Tahun',
      month: 'Bulan',
      drawerContent: {
        changeCompany: 'Ganti Perusahaan',
        update: 'Pembaruan Versi',
        account: 'Manajemen Akun',
        exit: 'Keluar',
        exitTitle: 'Yakin ingin keluar?'
      },
      empty: {
        title: 'Tidak ada jadwal yang dijadwalkan hari ini'
      }
    }
  }
};
