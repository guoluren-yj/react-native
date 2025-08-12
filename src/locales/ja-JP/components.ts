export default {
  schemaFilter: {},
  datePickerRange: {
    startTime: '開始時間',
    endTime: '終了時間'
  },
  alert: {
    title: 'ヒント',
    cancel: 'キャンセル',
    confirm: '確認'
  },
  callPhone: {
    title: '電話をかける',
    content: '電話をかけますか？',
    needCallPhonePermission: '通話権限が必要です',
    goSettingPre: '設定で通話権限を有効にしてください',
    cancel: 'キャンセル',
    goSetting: '設定へ',
    privacyPhoneCall: 'プライバシー番号発信',
    directCall: '直接発信',
    needCallPhonePermissionAlert: '通話権限が必要です。許可しますか？',
    privacyPhoneCallAlert: 'プライバシー番号で発信',
    virtualPhone: 'バーチャル番号',
    currentWorkPhone: '現在の業務用携帯番号',
    edit: '変更',
    workPhone: '業務用携帯番号',
    placeholder: '番号を入力してください',
    generateVirtualPhone: 'バーチャル番号を生成',
    callQualityWarning: '通話品質を確保するため、通話が録音される場合があります',

    permission: {
      alertTitle: '通話権限が必要です。許可しますか？',
      title: '通話権限が必要です',
      content: '設定で通話権限を有効にしてください'
    },
    callSelect: {
      title: '電話をかける',
      privacyCall: 'プライバシー番号発信',
      call: '直接発信'
    },
    privacyPhone: {
      callPhone: {
        title: 'プライバシー番号で発信',
        type: 'バーチャル番号',
        buttonTitle: '電話をかける',
        currentPhone: '現在の業務用携帯番号：',
        edit: '変更'
      },
      loadPhone: {
        title: '業務用携帯番号',
        placeholder: '番号を入力してください',
        buttonTitle: 'バーチャル番号を生成',
        tips: '通話品質を確保するため、通話が録音される場合があります'
      },
      consumeView: {
        title: 'バーチャル番号の権利を1回消費します。よろしいですか？',
        content: 'バーチャル番号の権利は1時間後にリセットされます',
        btTitle: '30日間表示しない'
      },
      selectCity: {
        tip: '候補者の希望都市または採用ニーズの都市と同じ番号を選択すると、つながりやすくなります！',
        select: 'バーチャル番号の地域を選択'
      }
    }
  },
  checkboxTag: {
    all: 'すべて',
    virtual: 'バーチャル番号',
    work: '業務用携帯番号'
  },
  inputDuplicate: {
    notFound: '同じ顧客は見つかりませんでした',
    checkDuplicate: '重複確認',
    checkDuplicateResult: '重複確認結果',
    type: 'タイプ',
    lastFollow: '最終フォロー',
    followUp: '担当',
    lastFollowContent: '最終フォロー内容'
  },
  modalPopupOrganizationTreeSelect: {
    headerText: '部門を選択してください'
  },
  selectPhoto: {
    camera: 'カメラ',
    album: 'アルバム',
    file: 'ファイル',
    needAlbumPermission: 'アルバム権限が必要です',
    goSettingPre: '設定でアルバム権限を有効にしてください',
    cancel: 'キャンセル',
    goSetting: '設定へ',
    needCameraPermission: 'カメラ権限が必要です',
    goSettingPreCamera: '設定でカメラ権限を有効にしてください',
    maxUpload: '最大{{max}}枚までアップロード可能です',
    needFileAccessPermission: 'ファイルアクセス権限が必要です',
    goSettingPreFile: '設定でファイルアクセス権限を有効にしてください',
    maxUploadFiles: `最大{{maxFiles}}個のファイルまでアップロード可能です`,
    filterSize: '10MBを超えるファイルはアップロードできません',
    filterType: '対応していないファイルタイプはアップロードできません',
    filterSizeType: '10MBを超えるか、対応していないタイプのファイルはアップロードできません',
    processing: '処理中です。しばらくお待ちください...',
    selectPhoto: '選択してください',
    uploadFile: 'ファイルをアップロード',
    needFileAccessPermissionAlert: 'ファイルアクセス権限が必要です',
    goSettingPreFileUpload: '設定でファイルアクセス権限を有効にしてください',
    downloadSuccess: 'ダウンロード完了。端末でファイルをご確認ください',
    importSuccess: 'インポート成功'
  }
};
