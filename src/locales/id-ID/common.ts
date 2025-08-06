import { Input } from 'postcss';

export default {
  pagination: {
    more: 'Tidak ada lagi',
    total: 'Total {{total}} data', // 修正为更自然的印尼语表达，并添加了变量占位符的规范形式
    noData: 'Belum ada data'
  },
  message: {
    delLoading: 'Sedang menghapus...',
    delSuccess: 'Berhasil dihapus',
    loading: 'Sedang memuat...',
    checkDuplicate: 'Sedang memeriksa duplikat...',
    saveSuccess: 'Berhasil disimpan',
    actionSuccess: 'Operasi berhasil',
    editSuccess: 'Berhasil diubah',
    saveLoading: 'Simpan automatis...',
    actionLoading: 'Sedang melakukan operasi...',
    exitConfirmation: 'Konfirmasi keluar',
    startDateCannotExceedEndDate: 'Tanggal mulai tidak boleh melebihi tanggal akhir',
    pleaseSelectAtLeastOneData: 'Silakan pilih setidaknya satu data!',
    deleteConfirmation: 'Konfirmasi penghapusan',
    deleteConfirmationSubTitle: 'Yakin ingin menghapus?'
  },
  modalContent: {
    exitEdit: 'Data belum disimpan. Apakah Anda ingin membatalkan pengeditan?'
  },
  schema: {
    select: {
      placeholder: 'Silakan pilih '
    },
    input: {
      placeholder: 'Silakan masukkan'
    }
  },
  navigatorTopText: {
    seletePerson: 'Pilih personil',
    selectCustomer: 'Pilih pelanggan'
  },
  button: {
    iSee: 'Saya mengerti',
    confirm: 'Konfirmasi',
    cancel: 'Batal',
    reset: 'Atur ulang',
    title: 'Pemberitahuan',
    goSetting: 'Pergi ke pengaturan',
    thinkAgain: 'Pikirkan lagi',
    collapse: 'Tutup',
    expand: 'Perluas'
  },
  constants: {
    'PKS_EBICYCLE_FAULT_ENABLE.0': 'Tidak dapat disewa',
    'PKS_EBICYCLE_FAULT_ENABLE.1': 'Dapat disewa',

    'PKS_CLUE_CLIENT.1': 'Petunjuk',
    'PKS_CLUE_CLIENT.2': 'Pelanggan',

    'PKS_CLIENT_STATUS.0': 'Belum dimulai',
    'PKS_CLIENT_STATUS.1': 'Sudah dimulai'
  }
};
