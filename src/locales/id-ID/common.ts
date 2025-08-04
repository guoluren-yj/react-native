import { Input } from 'postcss';

export default {
  pagination: {
    more: 'Tidak ada lagi',
    total: 'Total {{total}} item',
    noData: 'Tidak ada data'
  },
  message: {
    loading: 'Memuat...',
    checkDuplicate: 'Memeriksa duplikat...',
    saveSuccess: 'Berhasil disimpan',
    actionSuccess: 'Operasi berhasil',
    editSuccess: 'Berhasil diubah',
    actionLoading: 'Sedang beroperasi...',
    exitConfirmation: 'Konfirmasi keluar',
    startDateCannotExceedEndDate: 'Tanggal mulai tidak boleh melebihi tanggal akhir',
    pleaseSelectAtLeastOneData: 'Silakan pilih setidaknya satu data!',
    deleteConfirmation: 'Konfirmasi penghapusan',
    deleteConfirmationSubTitle: 'Yakin ingin menghapus?'
  },
  modalContent: {
    exitEdit: 'Data belum disimpan, apakah Anda ingin membatalkan penyuntingan?'
  },
  schema: {
    select: {
      placeholder: 'Silakan pilih'
    },
    input: {
      placeholder: 'Silakan masukkan'
    }
  },
  navigatorTopText: {
    seletePerson: 'Pilih orang',
    selectCustomer: 'Pilih pelanggan'
  },
  button: {
    iSee: 'Saya mengerti',
    confirm: 'Konfirmasi',
    cancel: 'Batal',
    reset: 'Atur ulang',
    title: 'Pemberitahuan',
    goSetting: 'Pergi ke pengaturan',
    thinkAgain: 'Pikirkan lagi'
  },
  constants: {
    'PKS_EBICYCLE_FAULT_ENABLE.0': 'Tidak dapat disewa',
    'PKS_EBICYCLE_FAULT_ENABLE.1': 'Dapat disewa',

    'PKS_CLUE_CLIENT.1': 'Petunjuk',
    'PKS_CLUE_CLIENT.2': 'Pelanggan',

    'PKS_CLIENT_STATUS.0': 'Belum diaktifkan',
    'PKS_CLIENT_STATUS.1': 'Sudah diaktifkan'
  }
};
