export default {
  request: {
    defaultFail: 'service failure'
  },
  http: {
    fail: 'There is a network glitch. Please try again later!'
  },
  pagination: {
    more: 'No more',
    total: 'Total {{total}} items',
    noData: 'No data available'
  },
  message: {
    delLoading: 'Deleting...',
    delSuccess: 'Deletion successful',
    loading: 'Loading...',
    checkDuplicate: 'Checking for duplicates...',
    saveSuccess: 'Saved successfully',
    actionSuccess: 'Operation successful',
    editSuccess: 'Modification successful',
    saveLoading: 'Saving...',
    actionLoading: 'Processing...',
    exitConfirmation: 'Exit Confirmation',
    startDateCannotExceedEndDate: 'Start date cannot exceed end date',
    pleaseSelectAtLeastOneData: 'Please select at least one item!',
    deleteConfirmation: 'Delete Confirmation',
    deleteConfirmationSubTitle: 'Are you sure you want to delete?'
  },
  modalContent: {
    exitEdit: 'The data has not been saved. Do you want to cancel editing?'
  },
  schema: {
    select: {
      placeholder: 'Please select '
    },
    input: {
      placeholder: 'Please enter'
    }
  },
  navigatorTopText: {
    seletePerson: 'Select Personnel',
    selectCustomer: 'Select Customer'
  },
  button: {
    iSee: 'I understand',
    confirm: 'Confirm',
    cancel: 'Cancel',
    reset: 'Reset',
    title: 'Prompt',
    goSetting: 'Go to Settings',
    thinkAgain: 'Think again',
    collapse: 'Collapse',
    expand: 'Expand'
  },
  constants: {
    'PKS_EBICYCLE_FAULT_ENABLE.0': 'Not available for rent',
    'PKS_EBICYCLE_FAULT_ENABLE.1': 'Available for rent',

    'PKS_CLUE_CLIENT.1': 'Lead',
    'PKS_CLUE_CLIENT.2': 'Customer',

    'PKS_CLIENT_STATUS.0': 'Not started',
    'PKS_CLIENT_STATUS.1': 'Started'
  },
  validate: {
    money: 'Please enter the number, with a maximum of two decimal places after the decimal point.',
    phone: 'Please enter your correct mobile phone number.',
    email: 'Please enter the correct email address.',
    stringMinMax: `The length should be within {{min}} - {{max}}`
  }
};
