import { title } from 'process';

export default {
  manage: {
    filter: {
      title: 'Penyaringan Data',
      classify: {
        title: 'Klasifikasi Petunjuk'
      },
      belonger: {
        title: 'Personel yang Bertanggung Jawab'
      },
      searchUserIds: {
        title: 'Personel Tertentu'
      },
      groupCodes: {
        title: 'Departemen Tertentu'
      },
      lastFollow: {
        title: 'Waktu Tindak Lanjut Terakhir'
      }
    },
    list: {
      add: 'Petunjuk management',
      title: 'Petunjuk',
      filter: 'Saring',
      listItem: {
        lastFollowTime: 'Waktu Tindak Lanjut Terakhir',
        name: 'Nama Kontak',
        phone: 'Nomor Ponsel',
        followUpName: 'Kepemilikan',
        action: {
          follow: 'Tindak Lanjut',
          task: 'Tugas',
          call: 'Telepon'
        }
      }
    },
    edit: {
      title: 'Edit Petunjuk'
    },
    add: {
      title: 'Tambahkan Petunjuk',
      duplicateResult: 'Hasil Pencarian Duplikat',
      duplicateModal: {
        type: 'Jenis',
        lastFollow: 'Tindak Lanjut Terakhir',
        belong: 'Kepemilikan',
        lastFollowContent: 'Konten Tindak Lanjut Terakhir'
      },
      isCreateLastFollow: {
        title: 'Buat Tugas Tindak Lanjut Berikutnya'
      },
      followUp: {
        title: 'Personel Tindak Lanjut',
        componentProps: {
          selectConfig: {
            title: 'Pilih Personel Tindak Lanjut'
          }
        },
        validator: {
          requiredMessage: 'Silakan pilih personel tindak lanjut'
        }
      },
      notifyPersons: {
        title: 'Personel yang Diberi Tahu',
        decoratorProps: {
          help: 'Setelah tugas berhasil dibuat, pengguna akan diberi tahu melalui pesan sistem'
        },
        componentProps: {
          selectConfig: {
            title: 'Pilih Personel yang Diberi Tahu'
          }
        }
      }
    },
    detail: {
      title: 'Detail Petunjuk',
      tab: {
        follow: 'Catatan Tindak Lanjut',
        detail: 'Detail Informasi',
        task: 'Catatan Tugas'
      },
      materials: {
        system: {
          title: 'Informasi Sistem',
          id: 'Nomor Sistem',
          createName: 'Personel yang Membuat',
          formerFollowUpName: 'Pemilik Sebelumnya',
          createTime: 'Waktu Pembuatan',
          updateTime: 'Waktu Pembaruan',
          lastFollowTime: 'Tindak Lanjut Terakhir',
          nextFollowTime: 'Tindak Lanjut Berikutnya'
        }
      },
      baseInfo: {
        status: 'Status Petunjuk',
        name: 'Nama Kontak',
        phone: 'Nomor Ponsel',
        roleType: 'Peran Kontak',
        followUpName: 'Kepemilikan Petunjuk',
        isTransformCustomer: 'Sudah Dikonversi Menjadi Pelanggan',
        isTransform: 'Informasi Bersama Platform'
      },
      action: {
        follow: 'Tulis Tindak Lanjut Baru',
        task: 'Buat Tugas Baru',
        changeClient: 'Konversi Menjadi Pelanggan',
        clueChangeStatus: 'Ubah Status',
        clueGet: 'Ambil Petunjuk',
        clueTransfer: 'Transfer Petunjuk',
        clueRelease: 'Lepaskan Petunjuk',
        clueCall: 'Telepon',
        clueEdit: 'Edit Petunjuk',
        clueDel: 'Hapus Petunjuk',
        more: 'Operasi Lainnya'
      },
      actionItem: {
        clueGet: {
          title: 'Apakah Anda yakin ingin mengambil petunjuk ini?',
          content:
            'Setelah {{day}} hari tidak ditindaklanjuti, petunjuk akan secara otomatis berubah menjadi petunjuk publik'
        },
        clueRelease: {
          tiele: 'Konfirmasi Pelepasan',
          content: 'Apakah Anda yakin ingin melepaskan petunjuk ini?'
        },
        clueDel: {
          tiele: 'Konfirmasi Penghapusan',
          content: 'Apakah Anda yakin ingin menghapus petunjuk ini?'
        }
      }
    }
  },
  follow: {
    add: {
      title: 'Buat Tindak Lanjut Baru',
      companyName: {
        title: 'Nama Pelanggan',
        componentProps: {
          selectConfig: {
            title: 'Pilih Pelanggan'
          }
        },
        validator: {
          requiredMessage: 'Silakan pilih pelanggan'
        }
      },
      status: {
        title: 'Status Petunjuk',
        validator: {
          requiredMessage: 'Silakan pilih status petunjuk'
        }
      },
      attachmentVOList: {
        title: 'Foto Kunjungan',
        decoratorProps: {
          help: 'Mendukung png, jpg, jpeg, maksimal 10M per file'
        },
        validator: {
          requiredMessage: 'Silakan pilih status petunjuk'
        }
      },
      isCreateLastFollow: {
        title: 'Buat Tugas Tindak Lanjut Berikutnya'
      },
      followUp: {
        title: 'Personel Tindak Lanjut',
        componentProps: {
          selectConfig: {
            title: 'Pilih Personel Tindak Lanjut'
          }
        },
        validator: {
          requiredMessage: 'Silakan pilih personel tindak lanjut'
        }
      },
      notifyPersons: {
        title: 'Personel yang Diberi Tahu',
        decoratorProps: {
          help: 'Setelah tugas berhasil dibuat, pengguna akan diberi tahu melalui pesan sistem'
        },
        componentProps: {
          selectConfig: {
            title: 'Pilih Personel yang Diberi Tahu'
          }
        }
      }
    },
    list: {
      contacts: 'Kontak'
    }
  },
  shareDetail: {
    title: 'Informasi Bersama Platform',
    identityResps: {
      title: 'Identitas Pelanggan'
    },
    region: {
      title: 'Wilayah Tempat Tinggal'
    }
  },
  task: {
    editTask: 'Edit Tugas Petunjuk',
    title: 'Buat Tugas Baru',
    bizId: {
      title: 'Bisnis Terkait',
      validator: {
        requiredMessage: 'Silakan pilih bisnis terkait'
      }
    },
    notifyPersons: {
      title: 'Personel yang Diberi Tahu',
      decoratorProps: {
        help: 'Setelah tugas berhasil dibuat, pengguna akan diberi tahu melalui pesan sistem'
      },
      componentProps: {
        selectConfig: {
          title: 'Pilih Personel yang Diberi Tahu'
        }
      }
    },
    followUp: {
      title: 'Personel Tindak Lanjut',
      componentProps: {
        selectConfig: {
          title: 'Pilih Personel Tindak Lanjut'
        }
      },
      validator: {
        requiredMessage: 'Silakan pilih personel tindak lanjut'
      }
    }
  }
};
