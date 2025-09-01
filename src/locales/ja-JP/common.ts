export default {
  request: {
    defaultFail: 'サービスエラー'
  },
  http: {
    fail: 'ネットワークに問題が発生しました。しばらくしてから再試行してください。'
  },
  pagination: {
    more: 'これ以上ありません',
    total: '合計 {{total}} 件',
    noData: 'データなし'
  },
  message: {
    delLoading: '削除中...',
    delSuccess: '削除成功',
    loading: '読み込み中...',
    checkDuplicate: '重複確認中...',
    saveSuccess: '保存成功',
    actionSuccess: '操作成功',
    editSuccess: '編集成功',
    saveLoading: '保存中...',
    actionLoading: '操作中...',
    exitConfirmation: '終了確認',
    startDateCannotExceedEndDate: '開始日は終了日を超えることはできません',
    pleaseSelectAtLeastOneData: '少なくとも1件のデータを選択してください！',
    deleteConfirmation: '削除確認',
    deleteConfirmationSubTitle: '本当に削除しますか？'
  },
  modalContent: {
    exitEdit: 'データが保存されていません。編集をキャンセルしますか？'
  },
  schema: {
    select: {
      placeholder: '選択してください'
    },
    input: {
      placeholder: '入力してください'
    }
  },
  navigatorTopText: {
    seletePerson: '担当者を選択',
    selectCustomer: '顧客を選択'
  },
  button: {
    iSee: '了解しました',
    confirm: '確認',
    cancel: 'キャンセル',
    reset: 'リセット',
    title: 'ヒント',
    goSetting: '設定へ',
    thinkAgain: '再考する',
    collapse: '折りたたむ',
    expand: '展開する'
  },
  constants: {
    'PKS_EBICYCLE_FAULT_ENABLE.0': '貸出不可',
    'PKS_EBICYCLE_FAULT_ENABLE.1': '貸出可',

    'PKS_CLUE_CLIENT.1': '見込み客',
    'PKS_CLUE_CLIENT.2': '顧客',

    'PKS_CLIENT_STATUS.0': '未開始',
    'PKS_CLIENT_STATUS.1': '開始済み'
  },
  validate: {
    money: '数字を入力してください。小数点以下は最大2桁までです',
    phone: '正しい携帯番号を入力してください',
    email: '正しいメールアドレスを入力してください',
    stringMinMax: `長さは{{min}}～{{max}}文字で入力してください`
  }
};
