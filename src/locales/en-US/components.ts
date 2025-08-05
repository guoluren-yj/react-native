export default {
  schemaFilter: {},
  datePickerRange: {
    startTime: 'Start Time',
    endTime: 'End Time'
  },
  alert: {
    title: 'Prompt',
    cancel: 'Cancel',
    confirm: 'Confirm'
  },
  callPhone: {
    title: 'Make a Call',
    content: 'Do you want to make a call?',
    needCallPhonePermission: 'Phone call permission is required to make calls',
    goSettingPre: 'Please go to settings to enable phone call permission',
    cancel: 'Cancel',
    goSetting: 'Go to Settings',
    privacyPhoneCall: 'Privacy Number Outbound Call',
    directCall: 'Direct Outbound Call',
    needCallPhonePermissionAlert: 'Phone call permission is required to make calls. Allow?',
    privacyPhoneCallAlert: 'Call via Privacy Number',
    virtualPhone: 'Virtual Number',
    currentWorkPhone: 'Current Work Phone Number',
    edit: 'Edit',
    workPhone: 'Work Phone Number',
    placeholder: 'Please enter the number',
    generateVirtualPhone: 'Generate Virtual Number',
    callQualityWarning: 'To ensure call quality, your call may be recorded',

    permission: {
      alertTitle: 'Phone call permission is required to make calls. Allow?',
      title: 'Phone call permission is required to make calls',
      content: 'Please go to settings to enable phone call permission'
    },
    callSelect: {
      title: 'Make a Call',
      privacyCall: 'Privacy Number Outbound Call',
      call: 'Direct Outbound Call'
    },
    privacyPhone: {
      callPhone: {
        title: 'Call via Privacy Number',
        type: 'Virtual Number',
        buttonTitle: 'Make a Call',
        currentPhone: 'Current Work Phone Number:',
        edit: 'Edit'
      },
      loadPhone: {
        title: 'Work Phone Number',
        placeholder: 'Please enter the number',
        buttonTitle: 'Generate Virtual Number',
        tips: 'To ensure call quality, your call may be recorded'
      },
      consumeView: {
        title: 'This will consume one virtual number privilege. Confirm?',
        content: 'Virtual number privilege resets in 1 hour',
        btTitle: 'Do not prompt again for 30 days'
      },
      selectCity: {
        tip: "Please select a number with the same city as the candidate's expected city or the recruitment city for better connectivity!",
        select: 'Select Virtual Number Location'
      }
    }
  },
  checkboxTag: {
    all: 'All',
    virtual: 'Virtual Number',
    work: 'Work Phone Number'
  },
  inputDuplicate: {
    notFound: 'No matching customer found',
    checkDuplicate: 'Check for Duplicates',
    checkDuplicateResult: 'Duplicate Check Result',
    type: 'Type',
    lastFollow: 'Last Follow-up',
    followUp: 'Ownership',
    lastFollowContent: 'Last Follow-up Content'
  },
  modalPopupOrganizationTreeSelect: {
    headerText: 'Please select a department'
  },
  selectPhoto: {
    camera: 'Camera',
    album: 'Album',
    file: 'File',
    needAlbumPermission: 'Album permission is required',
    goSettingPre: 'Please go to settings to enable album permission',
    cancel: 'Cancel',
    goSetting: 'Go to Settings',
    needCameraPermission: 'Camera permission is required',
    goSettingPreCamera: 'Please go to settings to enable camera permission',
    maxUpload: 'You can upload a maximum of {{max}} images',
    needFileAccessPermission: 'File access permission is required to select files',
    goSettingPreFile: 'Please go to settings to enable file access permission',
    maxUploadFiles: `You can upload a maximum of {{maxFiles}} files`,
    filterSize: 'Some files exceed 10MB and were not uploaded',
    filterType: 'Some file types are not supported and were not uploaded',
    filterSizeType: 'Some files exceed 10MB or have unsupported file types and were not uploaded',
    processing: 'Processing, please wait...',
    selectPhoto: 'Please select',
    uploadFile: 'Upload File',
    needFileAccessPermissionAlert: 'File access permission is required to upload files.',
    goSettingPreFileUpload: 'Please go to the settings to enable file access permission.',
    downloadSuccess: 'Download complete. Please check the downloaded file on your mobile phone.',
    importSuccess: 'Import successful.'
  }
};
